import "./globals.css";
import Script from "next/script";

export const metadata = {
  title: "Debdut Bhaduri — Minimal Slick",
  description: "Sleek minimal Next.js landing with animated typography and arrow",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700&family=Inter:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Script
          src="https://unpkg.com/@elevenlabs/convai-widget-embed"
          async
          strategy="afterInteractive"
          type="text/javascript"
        />
      </body>
    </html>
  );
}
