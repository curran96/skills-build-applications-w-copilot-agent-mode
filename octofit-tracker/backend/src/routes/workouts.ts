import express from 'express';
import Workout from '../models/Workout';

const router = express.Router();

router.get('/', async (_req, res) => {
  try {
    const workouts = await Workout.find().populate('user', 'fullName email').sort({ scheduledFor: 1 }).lean();

    res.json({
      resource: 'workouts',
      count: workouts.length,
      items: workouts,
    });
  } catch (error) {
    res.status(500).json({
      resource: 'workouts',
      message: 'Failed to fetch workouts',
      error: error instanceof Error ? error.message : 'Unknown error',
    });
  }
});

export default router;
