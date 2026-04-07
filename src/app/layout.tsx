import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'PayFlow — Smart Payment Dashboard',
  description: 'Manage subscriptions, transactions, and billing in one place.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
