import AuthGuard from '@/components/AuthGuard';
import Discover from '@/legacy/pages/Discover/Discover';
export default function Page() { return <AuthGuard><Discover /></AuthGuard>; }
