'use client';
import { BrowserRouter } from 'react-router-dom';
import AuthGuard from '@/components/AuthGuard';
import Discover from '@/legacy/pages/Discover/Discover';
export default function Page() { return <BrowserRouter><AuthGuard><Discover /></AuthGuard></BrowserRouter>; }
