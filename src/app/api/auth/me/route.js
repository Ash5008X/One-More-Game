import { NextResponse } from 'next/server';
import { getAuthenticatedUser, toSafeUser } from '@/lib/auth';

export const runtime = 'nodejs';

export async function GET(request) {
  const user = await getAuthenticatedUser(request);
  if (!user) return NextResponse.json({ message: 'Not authorized.' }, { status: 401 });
  return NextResponse.json({ success: true, user: toSafeUser(user) });
}
