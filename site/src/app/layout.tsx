import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "This is the main site",
  description: "The main site",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="bg-blue-700 text-white shadow-md">
          <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
            <span className="text-xl font-bold tracking-tight">
              This is the main site
            </span>
            <nav className="flex gap-8 text-sm font-medium">
              <Link href="/" className="hover:text-blue-200 transition-colors">
                Home
              </Link>
              <Link href="/poem" className="hover:text-blue-200 transition-colors">
                Poem
              </Link>
              <Link href="/help" className="hover:text-blue-200 transition-colors">
                Help
              </Link>
            </nav>
          </div>
        </header>
        <main className="max-w-4xl mx-auto px-6 py-10">{children}</main>
        <footer className="max-w-4xl mx-auto px-6 py-6 mt-8 border-t border-gray-200 text-sm text-gray-400">
          &copy; {new Date().getFullYear()} The Main Site
        </footer>
      </body>
    </html>
  );
}
