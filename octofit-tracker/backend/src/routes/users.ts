import express from 'express';
import User from '../models/User';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const users = await User.find().populate('team', 'name city').sort({ createdAt: -1 }).lean();

    res.json({
      resource: 'users',
      count: users.length,
      items: users,
    });
  } catch (error) {
    res.status(500).json({
      resource: 'users',
      message: 'Failed to fetch users',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
