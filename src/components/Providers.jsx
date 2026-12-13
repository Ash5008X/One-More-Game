'use client';

import { AuthProvider } from '@/legacy/context/AuthContext';

export default function Providers({ children }) {
  return <AuthProvider>{children}</AuthProvider>;
}
