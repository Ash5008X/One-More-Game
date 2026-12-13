import AuthGuard from '@/components/AuthGuard';
import Dashboard from '@/legacy/pages/Dashboard/Dashboard';
export default function Page() { return <AuthGuard><Dashboard /></AuthGuard>; }
