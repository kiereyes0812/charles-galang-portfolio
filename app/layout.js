import './globals.css';

export const metadata = {
  title: 'Charles Galang | Graphic Designer & Social Media Manager',
  description: 'Freelance Graphic Designer and Social Media Manager based in General Santos City, Philippines. Specializing in branding, logo design, social media graphics, and more.',
  keywords: ['graphic designer', 'social media manager', 'freelance', 'Philippines', 'branding', 'logo design'],
  authors: [{ name: 'Charles Galang' }],
  openGraph: {
    title: 'Charles Galang | Graphic Designer & Social Media Manager',
    description: 'Transforming ideas into impactful visuals.',
    type: 'website',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
