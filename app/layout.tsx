import './globals.css'
import { Space_Grotesk } from 'next/font/google'
import type { ReactNode } from 'react'

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
})

export const metadata = {
  title: 'OCD Studio',
  description: 'One Center Design',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.className}>
        {children}
      </body>
    </html>
  )
}
