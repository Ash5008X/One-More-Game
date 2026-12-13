import { NextResponse } from 'next/server';
import { registerUser } from '@/services/authService';
import { ApiError, handleApiError } from '@/lib/utilities';

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      throw new ApiError('Invalid JSON request body', 400);
    }

    const result = await registerUser(body || {});
    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    return handleApiError(error);
  }
}
