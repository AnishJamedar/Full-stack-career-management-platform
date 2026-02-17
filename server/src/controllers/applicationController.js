import { z } from 'zod';
import Application, { STAGES } from '../models/Application.js';

const applicationSchema = z.object({
  candidateName: z.string().min(2),
  candidateEmail: z.string().email(),
  roleApplied: z.string().min(2),
  stage: z.enum(STAGES).optional(),
  status: z.enum(['active', 'on-hold', 'closed']).optional(),
  source: z.string().optional(),
  salaryExpectation: z.number().optional(),
  resumeUrl: z.string().url().optional(),
  notes: z.string().optional(),
  tags: z.array(z.string()).optional(),
});

export const listApplications = async (req, res, next) => {
  try {
    const { stage, search, limit = 50 } = req.query;
    const query = {};
    if (stage) query.stage = stage;
    if (search) {
      query.$or = [
        { candidateName: { $regex: search, $options: 'i' } },
        { candidateEmail: { $regex: search, $options: 'i' } },
        { roleApplied: { $regex: search, $options: 'i' } },
      ];
    }
    const apps = await Application.find(query)
      .sort({ updatedAt: -1 })
      .limit(Number(limit));
    res.json(apps);
  } catch (error) {
    next(error);
  }
};

export const getApplication = async (req, res, next) => {
  try {
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    res.json(app);
  } catch (error) {
    next(error);
  }
};

export const createApplication = async (req, res, next) => {
  try {
    const payload = applicationSchema.parse(req.body);
    const app = await Application.create({
      ...payload,
      stageHistory: [{ stage: payload.stage || 'applied', note: 'Created' }],
    });
    res.status(201).json(app);
  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: error.errors.map((e) => e.message).join(', ') });
    }
    next(error);
  }
};

export const updateApplication = async (req, res, next) => {
  try {
    const payload = applicationSchema.partial().parse(req.body);
    const app = await Application.findById(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });

    const prevStage = app.stage;
    Object.assign(app, payload);
    if (payload.stage && payload.stage !== prevStage) {
      app.stageHistory.push({ stage: payload.stage, note: req.body.stageNote || 'Stage updated' });
    }
    await app.save();
    res.json(app);
  } catch (error) {
    if (error.name === 'ZodError') {
      return res.status(400).json({ message: error.errors.map((e) => e.message).join(', ') });
    }
    next(error);
  }
};

export const deleteApplication = async (req, res, next) => {
  try {
    const app = await Application.findByIdAndDelete(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application deleted' });
  } catch (error) {
    next(error);
  }
};
