
import './globals.css'

export const metadata = {
  title: 'Micro-Drip Calculator',
  description: 'Micro drip irrigation cost calculator',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
