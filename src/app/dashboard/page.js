'use client';
import { BrowserRouter } from 'react-router-dom';
import AuthGuard from '@/components/AuthGuard';
import Dashboard from '@/legacy/pages/Dashboard/Dashboard';
export default function Page() { return <BrowserRouter><AuthGuard><Dashboard /></AuthGuard></BrowserRouter>; }
