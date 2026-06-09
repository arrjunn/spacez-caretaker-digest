import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Spacez Caretaker Digest',
  description:
    'AI-generated weekly coaching reports for Spacez villa caretakers. Review insights from Airbnb, Booking.com, and Google — attributed, actionable, and fair.',
  icons: {
    icon: '/spacez-icon.svg',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: '#1C1A17',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
