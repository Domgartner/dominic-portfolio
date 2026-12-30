import type { Metadata } from "next";
import { Covered_By_Your_Grace, Familjen_Grotesk } from "next/font/google";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import "./globals.css";

const familjen = Familjen_Grotesk({
  variable: "--font-familjen",
  subsets: ["latin"],
});

/** Handwriting for what visitors write on the contact postcard. */
const handwriting = Covered_By_Your_Grace({
  variable: "--font-handwriting",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  // Link previews need full addresses. The picture is opengraph-image.jpg.
  metadataBase: new URL("https://dominicgartner-portfolio.vercel.app"),
  title: "Dominic Gartner",
  description:
    "Portfolio of Dominic Gartner, a software engineer based in Calgary, Canada.",
  openGraph: { type: "website", url: "/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${familjen.variable} ${handwriting.variable} antialiased`}
    >
      <body className="font-sans">
        {children}
        <GoogleAnalytics />
      </body>
    </html>
  );
}
