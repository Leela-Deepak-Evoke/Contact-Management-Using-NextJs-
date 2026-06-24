import type { Metadata } from "next";
import "./globals.css";
import { NavBar } from "./_components/NavBar";


export const metadata: Metadata = {
  title: "Contact Manager",
  description: "A contact management application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html
      lang="en"
    >
      <body className="min-h-full flex flex-col">
        <div className="bg-yellow-400 text-black py-2 overflow-hidden border-b border-yellow-500">
          <div className="animate-marquee whitespace-nowrap font-medium">
            🚀 The website is currently deployed with frontend functionality only. For backend integration, create a <strong>db.json</strong> file in any location on your system and follow the setup instructions by clicking the <strong>"Database Connect"</strong> button.
          </div>
        </div>
        <div className="min-h-screen bg-gray-50">
          <NavBar />
          <main className="container mx-auto px-4 py-8">
            {children}
          </main>

        </div>
      </body>
    </html>
  );
}
