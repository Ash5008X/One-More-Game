import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Game from '@/models/Game';

export const runtime = 'nodejs';

export async function GET(request) {
  try {
    await connectDB();
    const { searchParams } = new URL(request.url);
    const filter = { active: true };
    const category = searchParams.get('category');
    const search = searchParams.get('search');
    if (category && category.toLowerCase() !== 'all') filter.category = new RegExp('^' + category.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$', 'i');
    if (search) filter.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
      { category: { $regex: search, $options: 'i' } },
    ];
    const games = await Game.find(filter).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ success: true, games });
  } catch (error) {
    console.error('Games fetch failed:', error);
    return NextResponse.json({ message: 'Unable to fetch games.' }, { status: 500 });
  }
}
