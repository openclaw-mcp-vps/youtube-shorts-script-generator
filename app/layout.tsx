import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "YouTube Shorts Script Generator",
  description: "Generate viral YouTube Shorts scripts from trending topics"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="77dd9912-8e06-44f2-8154-8e1d56fa0816"></script>
      </head>
      <body>{children}</body>
    </html>
  );
}
