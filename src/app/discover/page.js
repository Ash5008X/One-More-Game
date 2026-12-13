import ProtectedRoute from '@/components/auth/ProtectedRoute';
import DashboardNavbar from '@/components/layout/DashboardNavbar/DashboardNavbar';
import SearchBar from '@/components/discover/SearchBar';
import FeaturedHero from '@/components/discover/FeaturedHero';
import TrendingGames from '@/components/discover/TrendingGames';
import BrowseCategories from '@/components/discover/BrowseCategories';
import AllGames from '@/components/discover/AllGames';
import '@/components/discover/Discover.css';

export default function DiscoverPage() {
  return (
    <ProtectedRoute>
      <div className="discover-page">
        <DashboardNavbar />

        <main className="discover-main">
          {/* Search Bar */}
          <SearchBar />

          {/* Featured Games Hero Carousel */}
          <FeaturedHero />

          {/* Trending Games */}
          <TrendingGames />

          {/* Browse by Category */}
          <BrowseCategories />

          {/* All Games */}
          <AllGames />
        </main>
      </div>
    </ProtectedRoute>
  );
}
