import './globals.css';
import Providers from '@/components/Providers';

export const metadata = {
  title: 'One More Game',
  description: 'Play, compete, and discover your next favourite game.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><Providers>{children}</Providers></body></html>;
}
