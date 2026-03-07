import './globals.css';

export const metadata = {
  title: 'MusicLink | Smart links for artists',
  description: 'Create one smart link for every release and send listeners to their favorite platform.',
  openGraph: {
    title: 'MusicLink smart links',
    description: 'Fast, mobile-first release pages with analytics and engagement.',
    type: 'website'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto min-h-screen max-w-6xl px-4 py-6 sm:px-6">{children}</main>
      </body>
    </html>
  );
}
