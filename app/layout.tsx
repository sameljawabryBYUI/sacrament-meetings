import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { auth } from "@/auth";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
  ),
  title: {
    template: "%s | Sacrament Meeting Planner",
    default: "Sacrament Meeting Planner — Paris Ward",
  },
  description:
    "Plan, organize, and review weekly sacrament meeting agendas, speakers, and hymns for the Paris Ward bishopric.",
  openGraph: {
    title: "Sacrament Meeting Planner — Paris Ward",
    description:
      "Plan, organize, and review weekly sacrament meeting agendas, speakers, and hymns for the Paris Ward bishopric.",
    type: "website",
  },
};

async function AuthenticatedHeader() {
  const session = await auth();
  return (
    <Header isLoggedIn={!!session?.user} userName={session?.user?.name} />
  );
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Suspense fallback={<Header isLoggedIn={false} />}>
          <AuthenticatedHeader />
        </Suspense>
        <main className="flex-grow flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}