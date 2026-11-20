import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import Header from "@/components/header"
import { Footer } from "@/components/footer"
import { DemoProvider } from "@/context/DemoContext"
import { CartProvider } from "@/context/CartContext"
import BookDemoModal from "@/components/BookDemoModal"
import CartDrawer from "@/components/shop/CartDrawer"
import FloatingWhatsApp from "@/components/FloatingWhatsApp"
import "./globals.css"

export const metadata: Metadata = {
  title: "DreamSkates Academy Singapore | Premier Inline Skating & Rollerblading School",
  description: "Singapore's premier inline skating school established in 2024. Certified NROC and SRF coaches providing progressive lessons for kids and adults at Jurong Lake Gardens.",
  keywords: ["DreamSkates Academy Singapore", "Inline Skating Lessons Singapore", "Rollerblading School SG", "Kids Skating Classes Singapore", "Adult Inline Skating SG", "SRSC Rollercross Singapore", "NROC Certified Skating Coaches"],
  openGraph: {
    title: "DreamSkates Academy Singapore",
    description: "Master the wheels with Singapore's premier inline skating academy. Professional progressive coaching for all ages.",
    url: "https://dreamskatesacademy.com",
    siteName: "DreamSkates Academy Singapore",
    locale: "en_SG",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" sizes="180x180" href="/dreamskate-logo.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/dreamskate-logo.png" />
        <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "SportsOrganization",
          "name": "DreamSkates Academy Singapore",
          "alternateName": "DreamSkates",
          "url": "https://dreamskatesacademy.com",
          "logo": "https://dreamskatesacademy.com/dreamskate-logo.png",
          "foundingDate": "2024",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "379 Clementi Avenue 5, #07-354",
            "addressLocality": "Singapore",
            "postalCode": "120379",
            "addressCountry": "SG"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+65 8854 9745",
            "contactType": "customer service",
            "email": "dreamskatesacademy@gmail.com"
          },
          "sameAs": [
            "https://www.instagram.com/dreamskatesacademy",
            "https://www.tiktok.com/@dreamskatesacademy",
            "https://linktr.ee/dreamskatesacademy"
          ]
        }
        `}
        </script>
      </head>
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <CartProvider>
          <DemoProvider>
            <Header />
            <Suspense fallback={null}>
              <main>{children}</main>
            </Suspense>
            <Footer />
            <Analytics />
            
            {/* Global Modal sits here, listening to the provider */}
            <BookDemoModal />
            <CartDrawer />
            <FloatingWhatsApp />
          </DemoProvider>
        </CartProvider>
      </body>
    </html>
  )
}