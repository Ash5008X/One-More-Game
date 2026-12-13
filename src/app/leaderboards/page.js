import AuthGuard from '@/components/AuthGuard';
import Leaderboards from '@/legacy/pages/Leaderboards/Leaderboards';
export default function Page() { return <AuthGuard><Leaderboards /></AuthGuard>; }
