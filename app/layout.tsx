import "./globals.css";
import { Geist } from "next/font/google";
import Sidebar from "@/components/sidebar";

const geist = Geist({
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geist.className} antialiased bg-gradient-to-br from-slate-50 via-indigo-50/30 to-sky-50/40 text-slate-900`}
      >
        <div className="flex min-h-screen">
          <Sidebar />

          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
