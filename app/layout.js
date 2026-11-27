import './globals.css';
import { site } from '../site.config';

export const metadata = {
  title: `${site.name}, ${site.place} | Sample Café Website`,
  description: 'A sample website design for a café in Mahabaleshwar. Mistwood Café is a made-up café.',
  robots: { index: false, follow: false }, // demo only, keep it out of search results
};

export const viewport = { themeColor: '#2E2420' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600&family=DM+Sans:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body>{children}</body>
    </html>
  );
}
