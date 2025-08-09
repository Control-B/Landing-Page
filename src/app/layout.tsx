import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Omniweb - AI-Powered Web Development & Digital Marketing",
  description: "Professional AI solutions for web development, mobile apps, chatbots, voice technology, and digital marketing services.",
  keywords: ["AI solutions", "web development", "mobile apps", "chatbots", "digital marketing", "SEO", "voice technology"],
  authors: [{ name: "Omniweb" }],
  openGraph: {
    title: "Omniweb - AI-Powered Web Development & Digital Marketing",
    description: "Professional AI solutions for web development, mobile apps, chatbots, voice technology, and digital marketing services.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Omniweb - AI-Powered Web Development & Digital Marketing",
    description: "Professional AI solutions for web development, mobile apps, chatbots, voice technology, and digital marketing services.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
