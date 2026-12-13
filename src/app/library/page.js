import AuthGuard from '@/components/AuthGuard';
import Library from '@/legacy/pages/Library/Library';
export default function Page() { return <AuthGuard><Library /></AuthGuard>; }
