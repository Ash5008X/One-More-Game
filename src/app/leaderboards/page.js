'use client';
import { BrowserRouter } from 'react-router-dom';
import AuthGuard from '@/components/AuthGuard';
import Leaderboards from '@/legacy/pages/Leaderboards/Leaderboards';
export default function Page() { return <BrowserRouter><AuthGuard><Leaderboards /></AuthGuard></BrowserRouter>; }
