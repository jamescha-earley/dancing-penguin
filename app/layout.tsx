import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Dancing Penguin",
  description: "A dancing penguin app deployed on Snowflake",
  icons: { icon: "/icon.svg" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
