import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import GameSession from '@/models/GameSession';
import { getAuthenticatedUser } from '@/lib/auth';

export const runtime = 'nodejs';

export async function GET(request) {
  const user = await getAuthenticatedUser(request);
  if (!user) return NextResponse.json({ message: 'Not authorized.' }, { status: 401 });
  try {
    await connectDB();
    const sessions = await GameSession.find({ 'players.user': user._id })
      .populate('game', 'title slug thumbnail category')
      .sort({ startedAt: -1 })
      .limit(50)
      .lean();
    return NextResponse.json({ success: true, sessions });
  } catch (error) {
    console.error('Session fetch failed:', error);
    return NextResponse.json({ message: 'Unable to fetch game sessions.' }, { status: 500 });
  }
}
