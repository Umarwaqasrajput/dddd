import "./globals.css";
import React from "react";

export const metadata = {
  title: "Dark Neon Project",
  description: "Futuristic Dark Slate & Neon Green Theme",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header>
          <h1>💚 DARK NEON PROJECT 💚</h1>
          <nav>
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/services">Services</a>
            <a href="/contact">Contact</a>
          </nav>
        </header>
        <main>{children}</main>
        <footer>© 2025 Dark Neon Futuristic Theme</footer>
      </body>
    </html>
  );
}
