import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardNavbar from '@/components/layout/DashboardNavbar/DashboardNavbar';
import './Library.css';

export default function LibraryPage() {
  return (
    <ProtectedRoute>
      <div className="library-page">
        <DashboardNavbar />
      </div>
    </ProtectedRoute>
  );
}
