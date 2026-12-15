import type { Metadata } from "next";
import localFont from "next/font/local";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider"
import { ScrollToTop } from "@/components/ui/ScrollAnimations"
import GradualBlur from "@/components/GradualBlur"
import JsonLd from "@/components/JsonLd"
import ViewTracker from "@/components/ViewTracker"
import AskAboutMe from "@/components/AskAboutMe"
import { personJsonLd, websiteJsonLd } from "@/lib/jsonld"

const hkGrotesk = localFont({
  src: [
    { path: '../fonts/ClashDisplay-Regular.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/ClashDisplay-Semibold.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/ClashDisplay-Bold.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-hk-grotesk',
  display: 'swap',
})

const inter = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })

const instrumentSerif = localFont({
  src: '../fonts/ClashDisplay-Regular.woff2',
  variable: '--font-instrument-serif'
})

export const metadata: Metadata = {
  metadataBase: new URL('https://vishwanathkarka.com'),
  title: 'Vishwanath Reddy Karka — Full Stack & Backend Engineer, Applied AI | Hyderabad',
  description:
    'Full stack and backend engineer in Hyderabad building Node.js and TypeScript services and applied AI (LLM APIs, MCP, agents). Software Engineer II at TV2Z. Immediate joiner, open to Bengaluru or remote.',
  keywords: [
    'Full Stack Developer Hyderabad',
    'Backend Developer Hyderabad',
    'Node.js developer',
    'TypeScript developer',
    'Applied AI engineer',
    'LLM engineer',
    'GenAI developer',
    'MCP',
    'AI agents',
  ],
  authors: [{ name: 'Vishwanath Reddy Karka', url: 'https://vishwanathkarka.com' }],
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: '/vishwanath.png',
  },
  openGraph: {
    url: 'https://vishwanathkarka.com/',
    siteName: 'Vishwanath Reddy Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [{
      url: '/vishwanath.png',
      width: 1200,
      height: 1200,
      alt: 'Vishwanath Reddy'
    }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: "dark" }} suppressHydrationWarning>
      <head>
        <link rel="icon" href="/vishwanath.png" />
      </head>
      <body className={`${hkGrotesk.className} ${hkGrotesk.variable} ${instrumentSerif.variable} ${inter.variable}`} suppressHydrationWarning={true}>
        <JsonLd data={personJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <div className="relative z-10">
            {children}
          </div>
          <GradualBlur 
            position="bottom" 
            height="5rem" 
            target="page" 
            zIndex={1}
            strength={2}
            divCount={5}
          />
          <ScrollToTop />
          <ViewTracker />
          <AskAboutMe />
        </ThemeProvider>
      </body>
    </html>
  );
}
