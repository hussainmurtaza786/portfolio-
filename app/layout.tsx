import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";

const siteUrl = "https://portfolio-tan-iota-17.vercel.app";
const siteTitle = "Hussain Murtaza | Full-Stack Developer in Karachi, Pakistan";
const siteDescription =
  "Hussain Murtaza is a full-stack web developer based in Karachi, Pakistan. He builds web applications with Next.js, React, TypeScript, Node.js, Prisma, and PostgreSQL.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Hussain Murtaza",
  },
  description: siteDescription,
  keywords: [
    "Hussain Murtaza",
    "Full-Stack Developer Karachi",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Node.js Developer",
  ],
  authors: [{ name: "Hussain Murtaza", url: "https://github.com/hussainmurtaza786" }],
  creator: "Hussain Murtaza",
  publisher: "Hussain Murtaza",
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: siteUrl,
    siteName: "Hussain Murtaza — Full-Stack Developer",
    type: "website",
    locale: "en_PK",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="noise">
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            className: "custom-toast",
            duration: 3000,
            style: {
              background: "#0D1321",
              color: "#E8F4F8",
              border: "1px solid #1E2D45",
              fontFamily: "'DM Sans', sans-serif",
            },
          }}
        />
      </body>
    </html>
  );
}
