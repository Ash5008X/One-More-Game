import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { createToken, toSafeUser } from '@/lib/auth';

export const runtime = 'nodejs';

export async function POST(request) {
  try {
    const { fullName, email, password } = await request.json();
    if (!fullName?.trim() || !email?.trim() || !password) {
      return NextResponse.json({ message: 'All fields are required.' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ message: 'Password must be at least 6 characters.' }, { status: 400 });
    }
    await connectDB();
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.findOne({ email: normalizedEmail })) {
      return NextResponse.json({ message: 'Email already exists.' }, { status: 409 });
    }
    const user = await User.create({ fullName: fullName.trim(), email: normalizedEmail, password });
    return NextResponse.json({ success: true, token: createToken(user._id), user: toSafeUser(user) }, { status: 201 });
  } catch (error) {
    console.error('Registration failed:', error);
    if (error.code === 11000) return NextResponse.json({ message: 'Email already exists.' }, { status: 409 });
    if (error.name === 'ValidationError') return NextResponse.json({ message: error.message }, { status: 400 });
    return NextResponse.json({ message: 'Unable to create account.' }, { status: 500 });
  }
}
