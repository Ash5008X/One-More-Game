'use client';
import { BrowserRouter } from 'react-router-dom';
import AuthGuard from '@/components/AuthGuard';
import Achievements from '@/legacy/pages/Achievements/Achievements';
export default function Page() { return <BrowserRouter><AuthGuard><Achievements /></AuthGuard></BrowserRouter>; }
