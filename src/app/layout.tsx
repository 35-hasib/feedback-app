import './globals.css';
import { ReactNode } from 'react';

export const metadata = {
  title: 'Feedback App',
  description: 'A simple feedback collection app',
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="bg-gray-200 min-h-screen">
        {children}
      </body>
    </html>
  );
}