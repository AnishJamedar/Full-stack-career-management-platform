import mongoose from 'mongoose';

export const STAGES = ['applied', 'screen', 'interview', 'offer', 'hired', 'rejected'];

const stageHistorySchema = new mongoose.Schema(
  {
    stage: { type: String, enum: STAGES, required: true },
    movedAt: { type: Date, default: Date.now },
    note: String,
  },
  { _id: false }
);

const applicationSchema = new mongoose.Schema(
  {
    candidateName: { type: String, required: true },
    candidateEmail: { type: String, required: true, lowercase: true },
    roleApplied: { type: String, required: true },
    stage: { type: String, enum: STAGES, default: 'applied' },
    status: { type: String, enum: ['active', 'on-hold', 'closed'], default: 'active' },
    source: { type: String, default: 'inbound' },
    salaryExpectation: Number,
    resumeUrl: String,
    notes: String,
    stageHistory: { type: [stageHistorySchema], default: [] },
    tags: { type: [String], default: [] },
  },
  { timestamps: true }
);

applicationSchema.methods.advanceStage = function advanceStage(nextStage, note) {
  this.stage = nextStage;
  this.stageHistory.push({ stage: nextStage, note });
};

export default mongoose.model('Application', applicationSchema);
