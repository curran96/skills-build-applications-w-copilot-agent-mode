import mongoose from 'mongoose';
import Activity from '../models/Activity';
import Leaderboard from '../models/Leaderboard';
import Team from '../models/Team';
import User from '../models/User';
import Workout from '../models/Workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Connected to octofit_db');
    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      Activity.deleteMany({}),
      Leaderboard.deleteMany({}),
      Workout.deleteMany({}),
      User.deleteMany({}),
      Team.deleteMany({}),
    ]);

    const [summitStriders, pulseRiders] = await Team.create([
      {
        name: 'Summit Striders',
        city: 'Denver',
        weeklyDistanceGoalKm: 140,
      },
      {
        name: 'Pulse Riders',
        city: 'Seattle',
        weeklyDistanceGoalKm: 180,
      },
    ]);

    const users = await User.create([
      {
        fullName: 'Maya Patel',
        email: 'maya.patel@octofit.dev',
        fitnessLevel: 'advanced',
        points: 1240,
        weeklyGoalMinutes: 320,
        team: summitStriders._id,
      },
      {
        fullName: 'Jordan Kim',
        email: 'jordan.kim@octofit.dev',
        fitnessLevel: 'intermediate',
        points: 910,
        weeklyGoalMinutes: 240,
        team: summitStriders._id,
      },
      {
        fullName: 'Avery Brooks',
        email: 'avery.brooks@octofit.dev',
        fitnessLevel: 'intermediate',
        points: 860,
        weeklyGoalMinutes: 210,
        team: pulseRiders._id,
      },
      {
        fullName: 'Riley Chen',
        email: 'riley.chen@octofit.dev',
        fitnessLevel: 'beginner',
        points: 540,
        weeklyGoalMinutes: 180,
        team: pulseRiders._id,
      },
    ]);

    const [maya, jordan, avery, riley] = users;

    await Team.findByIdAndUpdate(summitStriders._id, {
      members: [maya._id, jordan._id],
      captain: maya._id,
    });

    await Team.findByIdAndUpdate(pulseRiders._id, {
      members: [avery._id, riley._id],
      captain: avery._id,
    });

    await Activity.create([
      {
        user: maya._id,
        team: summitStriders._id,
        type: 'run',
        durationMinutes: 52,
        distanceKm: 10.5,
        caloriesBurned: 680,
        performedAt: new Date('2026-08-10T06:15:00Z'),
        notes: 'Tempo intervals before sunrise.',
      },
      {
        user: jordan._id,
        team: summitStriders._id,
        type: 'strength',
        durationMinutes: 48,
        caloriesBurned: 430,
        performedAt: new Date('2026-08-11T18:30:00Z'),
        notes: 'Lower body and core compound session.',
      },
      {
        user: avery._id,
        team: pulseRiders._id,
        type: 'ride',
        durationMinutes: 75,
        distanceKm: 29.7,
        caloriesBurned: 920,
        performedAt: new Date('2026-08-12T12:00:00Z'),
        notes: 'Lunch break hills with cadence drills.',
      },
      {
        user: riley._id,
        team: pulseRiders._id,
        type: 'walk',
        durationMinutes: 40,
        distanceKm: 3.8,
        caloriesBurned: 210,
        performedAt: new Date('2026-08-12T07:45:00Z'),
        notes: 'Incline treadmill walk.',
      },
      {
        user: maya._id,
        team: summitStriders._id,
        type: 'yoga',
        durationMinutes: 35,
        caloriesBurned: 140,
        performedAt: new Date('2026-08-13T20:10:00Z'),
        notes: 'Mobility recovery flow.',
      },
    ]);

    await Leaderboard.create([
      {
        period: '2026-W33',
        user: maya._id,
        team: summitStriders._id,
        score: 1240,
        rank: 1,
        highlights: '3 workouts over 50 minutes, top consistency.',
      },
      {
        period: '2026-W33',
        user: jordan._id,
        team: summitStriders._id,
        score: 910,
        rank: 2,
        highlights: 'Strong progression in resistance training volume.',
      },
      {
        period: '2026-W33',
        user: avery._id,
        team: pulseRiders._id,
        score: 860,
        rank: 3,
        highlights: 'Highest single-session calorie burn this week.',
      },
      {
        period: '2026-W33',
        user: riley._id,
        team: pulseRiders._id,
        score: 540,
        rank: 4,
        highlights: 'Completed every planned recovery session.',
      },
    ]);

    await Workout.create([
      {
        user: maya._id,
        title: 'Threshold Run + Cooldown Walk',
        category: 'cardio',
        difficulty: 'hard',
        estimatedMinutes: 65,
        instructions: [
          'Warm up 10 minutes at easy pace.',
          'Run 4 x 6 minutes at threshold pace with 2-minute jog recoveries.',
          'Finish with 10-minute cooldown walk and stretch.',
        ],
        scheduledFor: new Date('2026-08-15T06:00:00Z'),
        completed: false,
      },
      {
        user: jordan._id,
        title: 'Push/Pull Strength Ladder',
        category: 'strength',
        difficulty: 'moderate',
        estimatedMinutes: 50,
        instructions: [
          'Superset dumbbell rows and incline presses, 4 rounds.',
          'Add goblet squats and planks, 3 rounds.',
          'Cooldown with shoulder mobility drills.',
        ],
        scheduledFor: new Date('2026-08-15T18:00:00Z'),
        completed: false,
      },
      {
        user: avery._id,
        title: 'Recovery Spin + Mobility',
        category: 'recovery',
        difficulty: 'easy',
        estimatedMinutes: 45,
        instructions: [
          'Ride zone 1 for 30 minutes.',
          'Perform 15 minutes of hip and ankle mobility.',
        ],
        scheduledFor: new Date('2026-08-16T12:00:00Z'),
        completed: false,
      },
      {
        user: riley._id,
        title: 'Beginner HIIT Walk Intervals',
        category: 'cardio',
        difficulty: 'moderate',
        estimatedMinutes: 30,
        instructions: [
          'Walk briskly for 3 minutes.',
          'Alternate 1 minute fast / 2 minutes easy for 6 rounds.',
          'End with a 5-minute cooldown.',
        ],
        scheduledFor: new Date('2026-08-16T07:00:00Z'),
        completed: false,
      },
    ]);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
