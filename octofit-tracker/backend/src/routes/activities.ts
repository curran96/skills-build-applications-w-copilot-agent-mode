import express from 'express';
import Activity from '../models/Activity';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const activities = await Activity.find()
      .populate('user', 'fullName email')
      .populate('team', 'name city')
      .sort({ performedAt: -1 })
      .lean();

    res.json({
      resource: 'activities',
      count: activities.length,
      items: activities,
    });
  } catch (error) {
    res.status(500).json({
      resource: 'activities',
      message: 'Failed to fetch activities',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
