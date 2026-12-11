import { Roboto } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import './globals.css'

const roboto = Roboto({ subsets: ['latin'], weight: ["400", "500", "700"] })

export const metadata = {
  metadataBase: new URL('https://vertex-app.vercel.app'),
  title: 'Gustavo Henrique | Full-Stack & AI Developer',
  description: 'Portfolio of Gustavo Henrique — Full-Stack & AI Developer building production SaaS, multi-agent automations, and modern web & mobile applications.',
  keywords: [
    'Gustavo Henrique',
    'GustinCode',
    'Full-Stack Developer',
    'AI Developer',
    'Next.js',
    'React',
    'Python',
    'Flutter',
    'Multi-Agent Systems'
  ],
  authors: [{ name: 'Gustavo Henrique', url: 'https://github.com/GustinCode' }],
  openGraph: {
    title: 'Gustavo Henrique | Full-Stack & AI Developer',
    description: 'Production SaaS, full-stack web & mobile apps, and multi-agent AI automation pipelines.',
    url: 'https://vertex-app.vercel.app',
    siteName: 'Gustavo Henrique Portfolio',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gustavo Henrique | Full-Stack & AI Developer',
    description: 'Production SaaS, full-stack web & mobile apps, and multi-agent AI automation pipelines.',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className='scroll-smooth dark'>
      <body className={`${roboto.className} bg-[#08080a] text-zinc-100 antialiased selection:bg-primary/20 selection:text-primary`}>
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
