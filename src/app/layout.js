import './globals.css';
import { AuthProvider } from '@/context/AuthContext';

export const metadata = {
  title: 'One More Game',
  description:
    'One More Game is a browser-based gaming platform built with Next.js, MongoDB, and Unity WebGL.',
  icons: {
    icon: '/logos/one-more-game-logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
