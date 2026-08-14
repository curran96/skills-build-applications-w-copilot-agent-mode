import express from 'express';
import Team from '../models/Team';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const teams = await Team.find()
      .populate('members', 'fullName email points')
      .populate('captain', 'fullName email')
      .sort({ createdAt: -1 })
      .lean();

    res.json({
      resource: 'teams',
      count: teams.length,
      items: teams,
    });
  } catch (error) {
    res.status(500).json({
      resource: 'teams',
      message: 'Failed to fetch teams',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
