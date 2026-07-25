import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./providers";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Mudavath Hariprasad | Data Science & Software Engineer",
  description:
    "Personal portfolio of Mudavath Hariprasad - B.Tech CSE (Data Science) graduate specializing in Python, Machine Learning, TensorFlow, OpenCV, Flask, and full-stack software development.",
  keywords: [
    "Mudavath Hariprasad",
    "Data Science Engineer",
    "Machine Learning Developer",
    "Software Engineer Portfolio",
    "Python Developer",
    "TensorFlow OpenCV",
    "Flask Web Applications",
    "Hyderabad Software Engineer",
  ],
  authors: [{ name: "Mudavath Hariprasad" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mudavath-hariprasad.vercel.app",
    title: "Mudavath Hariprasad | Portfolio",
    description:
      "Explore Mudavath Hariprasad's projects in AI emotion detection, machine learning price forecasting, and full-stack software engineering.",
    siteName: "Mudavath Hariprasad Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mudavath Hariprasad | Data Science & Software Engineer",
    description:
      "Personal portfolio of Mudavath Hariprasad - B.Tech CSE (Data Science) graduate.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${inter.variable} ${outfit.variable} font-sans antialiased min-h-screen bg-background text-foreground transition-colors duration-300 selection:bg-indigo-500 selection:text-white`}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
