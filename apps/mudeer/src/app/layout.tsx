import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Crown Mudeer Portal',
  description: 'Private owner management portal for Crown Perfume & Attar.',
  robots: { index: false, follow: false },
};

export default function MudeerLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: '#03120d', color: '#FBF7EE', fontFamily: 'system-ui, sans-serif' }}>
        {children}
      </body>
    </html>
  );
}
