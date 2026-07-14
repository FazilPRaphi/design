import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata = {
  title: "Nexus — The Future of Collaborative Work",
  description:
    "Nexus brings your team together with AI-powered workflows, real-time collaboration, and intelligent automation. Boost productivity and ship faster.",
  keywords: ["productivity", "collaboration", "AI", "workflow", "team"],
  openGraph: {
    title: "Nexus — The Future of Collaborative Work",
    description: "AI-powered collaboration platform for modern teams.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
