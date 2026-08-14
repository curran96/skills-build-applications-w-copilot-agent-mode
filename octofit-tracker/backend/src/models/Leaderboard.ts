import { InferSchemaType, Schema, model, models } from 'mongoose';

const leaderboardSchema = new Schema(
  {
    period: { type: String, required: true, trim: true },
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    team: { type: Schema.Types.ObjectId, ref: 'Team', default: null },
    score: { type: Number, required: true, min: 0 },
    rank: { type: Number, required: true, min: 1 },
    highlights: { type: String, default: '' },
  },
  { timestamps: true }
);

leaderboardSchema.index({ period: 1, rank: 1 }, { unique: true });

export type LeaderboardDocument = InferSchemaType<typeof leaderboardSchema>;

const Leaderboard = models.Leaderboard || model('Leaderboard', leaderboardSchema);

export default Leaderboard;