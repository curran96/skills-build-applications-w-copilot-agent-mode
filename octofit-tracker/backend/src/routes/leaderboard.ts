import express from 'express';
import Leaderboard from '../models/Leaderboard';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const leaderboard = await Leaderboard.find()
      .populate('user', 'fullName email')
      .populate('team', 'name city')
      .sort({ rank: 1 })
      .lean();

    res.json({
      resource: 'leaderboard',
      count: leaderboard.length,
      items: leaderboard,
    });
  } catch (error) {
    res.status(500).json({
      resource: 'leaderboard',
      message: 'Failed to fetch leaderboard entries',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
