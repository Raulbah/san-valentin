import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body className="bg-linear-to-br from-pink-100 via-rose-100 to-red-200 flex items-center justify-center">
        {children}
      </body>
    </html>
  )
}
