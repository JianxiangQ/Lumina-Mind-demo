import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Lumina Mind",
  description: "AI-powered flashcard learning system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="bg-white dark:bg-gray-800 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16">
              <div className="flex space-x-8">
                <a href="/" className="inline-flex items-center px-1 pt-1 text-gray-900 dark:text-white">
                  Lumina Mind
                </a>
                <a href="/cards" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                  Cards
                </a>
                <a href="/generate" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                  Generate
                </a>
                <a href="/review" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                  Review
                </a>
                <a href="/backup" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                  Backup
                </a>
                <a href="/settings" className="inline-flex items-center px-1 pt-1 text-gray-500 hover:text-gray-900 dark:text-gray-300 dark:hover:text-white">
                  Settings
                </a>
              </div>
            </div>
          </div>
        </nav>
        <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}
