import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trading Mining Site",
  description: "The world's top 10 trading experts in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <header className="bg-gray-900 text-white p-4">
          <h1 className="text-2xl font-bold">Trading Mining Site</h1>
        </header>
        <main className="p-4">{children}</main>
      </body>
    </html>
  );
}
