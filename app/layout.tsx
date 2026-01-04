import './globals.css'

export const metadata = {
  title: 'motorshop',
  description: 'a shopee-style e-commerce web app for buying and selling motorcycles and parts, with authentication, cart, payments, and admin controls.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
