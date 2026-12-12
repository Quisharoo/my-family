import { Fraunces, Work_Sans } from "next/font/google";
import "./globals.css";

const headline = Fraunces({
  subsets: ["latin"],
  variable: "--font-headline",
});

const body = Work_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const description =
  "Explore Quish households on a map of Ireland and follow linked families across censuses.";

export const metadata = {
  metadataBase: new URL("https://quish-family.vercel.app"),
  title: {
    default: "Quish Family Explorer",
    template: "%s | Quish Family Explorer",
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
    apple: "/icon.svg",
  },
  description,
  openGraph: {
    title: "Quish Family Explorer",
    description,
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Quish Family Explorer",
    description,
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${headline.variable} ${body.variable}`}>{children}</body>
    </html>
  );
}
