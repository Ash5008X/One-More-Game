'use client';

import './globals.css';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@/legacy/context/AuthContext';
import App from '@/legacy/App';

export default function RootLayout() {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </AuthProvider>
      </body>
    </html>
  );
}
