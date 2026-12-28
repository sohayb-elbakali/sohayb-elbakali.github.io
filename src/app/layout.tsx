import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Archivo (SIL Open Font License), bundled so it never depends on Google Fonts.
const archivo = localFont({
  src: './fonts/archivo-latin.woff2',
  weight: '100 900',
  variable: '--font-archivo',
  display: 'swap',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
})

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#EDEFF1',
}

export const metadata: Metadata = {
  metadataBase: new URL('https://sohayb-elbakali.github.io'),
  title: 'Sohayb El Bakali - Software Engineer',
  description: 'Sohayb El Bakali - Full Stack Software Engineer specializing in Java Spring Boot, MERN Stack, DevOps, and Cloud Technologies. Expert in Backend Development, Microservices, Docker, Kubernetes, AWS, and CI/CD.',
  keywords: [
    'Sohayb El Bakali',
    'Software Engineer',
    'Full Stack Developer',
    'DevOps Engineer',
    'Cloud Engineer',
    'Java Spring Boot Developer',
    'MERN Stack Developer',
    'Backend Developer',
    'Microservices',
    'Docker',
    'Kubernetes',
    'AWS',
    'Jenkins',
    'CI/CD',
    'React Developer',
    'Node.js Developer',
    'MongoDB',
    'PostgreSQL',
    'Software Engineering Student',
    'ESI Morocco',
    'Rabat Software Engineer',
    'Morocco Tech',
  ],
  authors: [{ name: 'Sohayb El Bakali' }],
  creator: 'Sohayb El Bakali',
  publisher: 'Sohayb El Bakali',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://sohayb-elbakali.github.io',
    title: 'Sohayb El Bakali - Software Engineer | DevOps & Cloud Enthusiast',
    description: 'Full Stack Software Engineer specializing in Java Spring Boot, MERN Stack, DevOps, and Cloud Technologies.',
    siteName: 'Sohayb El Bakali Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sohayb El Bakali - Software Engineer',
    description: 'Full Stack Software Engineer specializing in Java Spring Boot, MERN Stack, DevOps, and Cloud Technologies.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={archivo.variable}>
      <body className="font-sans">
        {children}
      </body>
    </html>
  )
}
