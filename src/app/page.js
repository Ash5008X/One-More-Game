import Navbar from '@/components/layout/Navbar/Navbar';
import Hero from '@/components/Hero/Hero';
import FeaturedGames from '@/components/FeaturedGames/FeaturedGames';
import FeatureHighlights from '@/components/FeatureHighlights/FeatureHighlights';
import Footer from '@/components/layout/Footer/Footer';
import './Home.css';

export default function HomePage() {
  return (
    <div className="home-page">
      <Navbar />

      <main className="home-page__main">
        <Hero />
        <FeaturedGames />
        <FeatureHighlights />
      </main>

      <Footer />
    </div>
  );
}
