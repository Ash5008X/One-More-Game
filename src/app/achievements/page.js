import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardNavbar from '@/components/layout/DashboardNavbar/DashboardNavbar';
import './Achievements.css';

export default function AchievementsPage() {
  return (
    <ProtectedRoute>
      <div className="achievements-page">
        <DashboardNavbar />
      </div>
    </ProtectedRoute>
  );
}
