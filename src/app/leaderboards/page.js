import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardNavbar from '@/components/layout/DashboardNavbar/DashboardNavbar';
import './Leaderboards.css';

export default function LeaderboardsPage() {
  return (
    <ProtectedRoute>
      <div className="leaderboards-page">
        <DashboardNavbar />
      </div>
    </ProtectedRoute>
  );
}
