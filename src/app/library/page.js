'use client';
import { BrowserRouter } from 'react-router-dom';
import AuthGuard from '@/components/AuthGuard';
import Library from '@/legacy/pages/Library/Library';
export default function Page() { return <BrowserRouter><AuthGuard><Library /></AuthGuard></BrowserRouter>; }
