import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { createToken, toSafeUser } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST(request) {
  try {
    const { email, password } = await request.json();
    if (!email?.trim() || !password) {
      return NextResponse.json({ message: 'Email and password are required.' }, { status: 400 });
    }
    await connectDB();
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select('+password');
    if (!user || !(await user.matchPassword(password))) {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    }
    user.lastSeen = new Date();
    await user.save();
    return NextResponse.json({ success: true, token: createToken(user._id), user: toSafeUser(user) });
  } catch (error) {
    console.error('Login failed:', error);
    return NextResponse.json({ message: 'Unable to log in.' }, { status: 500 });
  }
}
