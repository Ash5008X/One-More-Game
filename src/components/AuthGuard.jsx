'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/legacy/hooks/useAuth';

export default function AuthGuard({ children }) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) router.replace('/auth');
  }, [loading, user, router]);

  if (loading || !user) {
    return <div style={{ display:'flex', justifyContent:'center', alignItems:'center', minHeight:'100vh', color:'#00ff9d', background:'#0a0a0c', fontFamily:'Inter, sans-serif' }}>Loading...</div>;
  }

  return children;
}
