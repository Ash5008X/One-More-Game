import connectDB from '@/lib/mongodb';
import User from '@/models/User';
import { generateToken } from '@/lib/auth';
import { ApiError } from '@/lib/utilities';

/**
 * Shapes a safe user payload to include in responses.
 * Ensures the password hash is never exposed.
 */
export function buildUserPayload(user) {
  return {
    _id: user._id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    bio: user.bio,
    provider: user.provider,
    stats: user.stats,
    lastLogin: user.lastLogin,
    isVerified: user.isVerified,
    createdAt: user.createdAt,
  };
}

/**
 * Registers a new local user and returns a signed JWT + safe user payload.
 */
export async function registerUser({ fullName, email, password }) {
  if (!fullName || !email || !password) {
    throw new ApiError('All fields are required', 400);
  }

  await connectDB();

  const emailTaken = await User.findOne({ email: email.toLowerCase() });
  if (emailTaken) {
    throw new ApiError('Email already exists', 409);
  }

  const user = await User.create({ fullName, email, password });
  const token = generateToken(user._id);

  return {
    success: true,
    token,
    user: buildUserPayload(user),
  };
}

/**
 * Authenticates an existing user and returns a signed JWT + safe user payload.
 */
export async function loginUser({ email, password }) {
  if (!email || !password) {
    throw new ApiError('Email and password are required', 400);
  }

  await connectDB();

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

  if (!user || !(await user.matchPassword(password))) {
    throw new ApiError('Invalid email or password', 401);
  }

  user.lastLogin = new Date();
  await user.save();

  const token = generateToken(user._id);

  return {
    success: true,
    token,
    user: buildUserPayload(user),
  };
}
