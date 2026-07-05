import './globals.css';

export const metadata = {
  title: 'PeakOS',
  description: 'AI performance operating system for endurance athletes'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
