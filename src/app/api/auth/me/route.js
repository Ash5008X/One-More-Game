import { NextResponse } from 'next/server';
import { getAuthUser } from '@/lib/auth';
import { buildUserPayload } from '@/services/authService';
import { handleApiError } from '@/lib/utilities';

export async function GET(request) {
  try {
    const user = await getAuthUser(request);
    return NextResponse.json(
      {
        success: true,
        user: buildUserPayload(user),
      },
      { status: 200 }
    );
  } catch (error) {
    return handleApiError(error);
  }
}
