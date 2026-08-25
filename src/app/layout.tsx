import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { SITE } from "@/lib/content";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${SITE.shortName} — ${SITE.tagline}`,
    template: `%s · ${SITE.shortName}`,
  },
  description:
    "Xi'an Nengfang manufactures custom copper flexible connections — copper foil flexible busbars, diffusion-welded shunts and braided links for switchgear, GIS, VCB and transformers.",
  metadataBase: new URL("https://nengfang-copper.com"),
  openGraph: {
    title: `${SITE.shortName} — ${SITE.tagline}`,
    description:
      "Custom copper flexible connections for the world's leading electrical infrastructure.",
    type: "website",
    url: "https://nengfang-copper.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
