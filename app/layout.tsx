import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SkillMirror AI | AI Interview Preparation",
  description:
    "Practice job interviews with AI-generated questions, voice practice, personalized feedback, performance analytics and downloadable reports.",

  applicationName: "SkillMirror AI",

  authors: [
    { name: "Abhay Singh" }
  ],

  keywords: [
    "AI Interview",
    "Mock Interview",
    "Interview Preparation",
    "AI Interview Coach",
    "SkillMirror AI",
    "Job Preparation",
    "Career Development",
  ],

  metadataBase: new URL(
    "https://skillmirror-ai-pi.vercel.app"
  ),

  openGraph: {
    title: "SkillMirror AI — Practice Today. Get Hired Tomorrow.",
    description:
      "Prepare for your next job interview with personalized AI-powered practice.",
    url: "https://skillmirror-ai-pi.vercel.app",
    siteName: "SkillMirror AI",
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "SkillMirror AI",
    description:
      "Your personal AI-powered interview preparation platform.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
