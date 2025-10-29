import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Todo App with next.js",
  description: "Todo application built with next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body

      ><nav className="bg-blue-900 text-white p-4">
        <div className="container mx-auto flex gap-4">
          <a href="/home" className="hover:underline">Home</a>
          <a href="/about" className="hover:underline">About</a>

        </div>
      </nav>
        {children}
      </body>
    </html>
  );
}
