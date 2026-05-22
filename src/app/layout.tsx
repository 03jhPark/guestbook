import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: '우리 반 방명록',
  description: '선후배, 동기 간의 자유로운 소통 공간',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={`${inter.className} bg-[#FAF9F6]`}>
        <div className="max-w-md mx-auto min-h-screen bg-[#FAF9F6] shadow-md relative flex flex-col">
          {children}
        </div>
      </body>
    </html>
  )
}
