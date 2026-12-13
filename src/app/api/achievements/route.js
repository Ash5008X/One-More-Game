import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Achievement from '@/models/Achievement';
import UserAchievement from '@/models/UserAchievement';
import { getAuthenticatedUser } from '@/lib/auth';

export const runtime = 'nodejs';

export async function GET(request) {
  try {
    await connectDB();
    const user = await getAuthenticatedUser(request);
    const achievements = await Achievement.find().sort({ xp: 1 }).lean();
    const unlocked = user
      ? await UserAchievement.find({ user: user._id }).select('achievement unlockedAt').lean()
      : [];
    const unlockedIds = new Set(unlocked.map((item) => item.achievement.toString()));
    return NextResponse.json({
      success: true,
      achievements: achievements.map((item) => ({
        ...item,
        unlocked: unlockedIds.has(item._id.toString()),
        unlockedAt: unlocked.find((entry) => entry.achievement.toString() === item._id.toString())?.unlockedAt || null,
      })),
    });
  } catch (error) {
    console.error('Achievements fetch failed:', error);
    return NextResponse.json({ message: 'Unable to fetch achievements.' }, { status: 500 });
  }
}
