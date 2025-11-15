// app/layout.jsx
import './globals.css'
import { ReactNode } from 'react';
export const metadata = {
  title: 'Sistem Admin Koperasi Sekolah',
  description: 'Aplikasi manajemen koperasi sekolah',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}
