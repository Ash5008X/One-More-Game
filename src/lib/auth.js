import jwt from 'jsonwebtoken';
import User from '@/models/User';
import connectDB from '@/lib/mongodb';

export function createToken(userId) {
  if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET is not configured.');
  return jwt.sign({ id: userId.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' });
}

export async function getAuthenticatedUser(request) {
  const header = request.headers.get('authorization') || '';
  if (!header.startsWith('Bearer ')) return null;
  try {
    if (!process.env.JWT_SECRET) return null;
    const payload = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    await connectDB();
    return await User.findById(payload.id).select('-password');
  } catch {
    return null;
  }
}

export function toSafeUser(user) {
  return {
    _id: user._id,
    fullName: user.fullName,
    username: user.username,
    email: user.email,
    avatar: user.avatar,
    bio: user.bio,
    provider: user.provider,
    stats: user.stats,
    settings: user.settings,
    lastSeen: user.lastSeen,
    createdAt: user.createdAt,
  };
}
