import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Leaderboard from '@/models/Leaderboard';

export const runtime = 'nodejs';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const gameId = searchParams.get('gameId');
    const filter = gameId ? { game: gameId } : {};
    const entries = await Leaderboard.find(filter)
      .populate('user', 'fullName username avatar')
      .populate('game', 'title slug')
      .sort({ rating: -1, wins: -1 })
      .limit(100)
      .lean();
    return NextResponse.json({ success: true, entries });
  } catch (error) {
    console.error('Leaderboard fetch failed:', error);
    return NextResponse.json({ message: 'Unable to fetch leaderboard.' }, { status: 500 });
  }
}
