import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export const metadata: Metadata = {
  metadataBase: new URL('https://sohayb-el-bakali.me'),
  title: 'Sohayb El Bakali ',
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
    'Microservices ',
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
    url: 'https://sohayb-el-bakali.me',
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme');
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {
                document.documentElement.classList.add('dark');
              }
            `,
          }}
        />
      </head>
      <body className={`${inter.className} bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-gray-100`}>
        {children}
      </body>
    </html>
  )
} 
