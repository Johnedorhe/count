import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: "Fieldnotes | A place for your thoughts",
  description: "A simple, personal space to write and keep your notes.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", inter.className, "font-sans",)}
    >
      <body className="min-h-full flex flex-col">
        {children}
        </body>
    </html>
  );
}
