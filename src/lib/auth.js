import jwt from 'jsonwebtoken';
import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { ApiError } from '@/lib/utilities';

/**
 * Generates a signed JWT for the given user ID.
 * @param {string} userId - The MongoDB _id of the authenticated user.
 * @returns {string} Signed JWT string.
 */
export function generateToken(userId) {
  if (!process.env.JWT_SECRET) {
    throw new Error('Please define the JWT_SECRET environment variable');
  }

  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
}

/**
 * Verifies a JWT string and returns the decoded payload.
 * @param {string} token - Raw JWT token.
 * @returns {object} Decoded JWT payload.
 */
export function verifyToken(token) {
  if (!process.env.JWT_SECRET) {
    throw new Error('Please define the JWT_SECRET environment variable');
  }

  return jwt.verify(token, process.env.JWT_SECRET);
}

/**
 * Authenticates a Next.js API Request by verifying the Authorization Bearer token
 * and loading the corresponding user (without password) from MongoDB.
 * @param {Request} request - Incoming Next.js Request object.
 * @returns {Promise<object>} Authenticated Mongoose User document.
 */
export async function getAuthUser(request) {
  const authHeader = request.headers.get('authorization');

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new ApiError('Not authorized — no token', 401);
  }

  const token = authHeader.split(' ')[1];

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new ApiError('Not authorized — invalid token', 401);
  }

  await connectDB();
  const user = await User.findById(decoded.id).select('-password');

  if (!user) {
    throw new ApiError('Not authorized — user not found', 401);
  }

  return user;
}
