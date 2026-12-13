import AuthGuard from '@/components/AuthGuard';
import Achievements from '@/legacy/pages/Achievements/Achievements';
export default function Page() { return <AuthGuard><Achievements /></AuthGuard>; }
