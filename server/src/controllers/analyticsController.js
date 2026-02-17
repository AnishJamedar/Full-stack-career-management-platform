import Application, { STAGES } from '../models/Application.js';

const buildMatch = ({ from, to }) => {
  if (!from && !to) return {};
  const createdAt = {};
  if (from) createdAt.$gte = new Date(from);
  if (to) createdAt.$lte = new Date(to);
  return { createdAt };
};

export const funnelSummary = async (req, res, next) => {
  try {
    const match = buildMatch(req.query);
    const [stageCountsRaw, timelineRaw] = await Promise.all([
      Application.aggregate([
        { $match: match },
        { $group: { _id: '$stage', count: { $sum: 1 } } },
      ]),
      Application.aggregate([
        { $match: match },
        { $unwind: '$stageHistory' },
        { $group: {
          _id: {
            stage: '$stageHistory.stage',
            bucket: { $dateToString: { format: '%Y-%m', date: '$stageHistory.movedAt' } },
          },
          count: { $sum: 1 },
        } },
        { $sort: { '_id.bucket': 1 } },
      ]),
    ]);

    const stageCounts = STAGES.reduce((acc, stage) => {
      const hit = stageCountsRaw.find((entry) => entry._id === stage);
      acc[stage] = hit?.count || 0;
      return acc;
    }, {});

    const conversion = STAGES.reduce((arr, stage, idx) => {
      if (idx === 0) return arr;
      const prevStage = STAGES[idx - 1];
      const prevCount = stageCounts[prevStage] || 0;
      const currentCount = stageCounts[stage] || 0;
      const rate = prevCount === 0 ? 0 : Number(((currentCount / prevCount) * 100).toFixed(1));
      arr.push({ from: prevStage, to: stage, rate });
      return arr;
    }, []);

    const timeline = timelineRaw.map((entry) => ({
      stage: entry._id.stage,
      bucket: entry._id.bucket,
      count: entry.count,
    }));

    res.json({ stageCounts, conversion, timeline });
  } catch (error) {
    next(error);
  }
};

export const sourceBreakdown = async (req, res, next) => {
  try {
    const match = buildMatch(req.query);
    const sources = await Application.aggregate([
      { $match: match },
      { $group: { _id: '$source', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);
    res.json(sources.map((item) => ({ source: item._id || 'unknown', count: item.count })));
  } catch (error) {
    next(error);
  }
};
