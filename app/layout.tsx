import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'India Accounting Laws | Navigator',
  description: 'Search and browse Indian accounting laws, standards, and guidance.',
  icons: [{ rel: 'icon', url: '/favicon.ico' }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <header className="mb-8">
            <h1 className="text-2xl font-bold text-brand-700">India Accounting Laws</h1>
            <p className="text-sm text-gray-600">Authoritative acts, standards (Ind AS/AS), rules, and guidance notes.</p>
          </header>
          {children}
          <footer className="mt-16 border-t pt-6 text-xs text-gray-500">
            <p>
              For reference only. Always consult official gazette publications and professional advice.
            </p>
          </footer>
        </div>
      </body>
    </html>
  );
}
