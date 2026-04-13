import type { Metadata, Viewport } from "next";
import "./globals.css";
import WindowInfo from "@/components/ui/layout/WindowInfo";

export const metadata: Metadata = {
  title: "HR Screening Review",
  description:
    "Mobile-friendly review app for HR screening interview questions.",
};

export const viewport: Viewport = {
  themeColor: "#111111",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <WindowInfo />
        {children}
      </body>
    </html>
  );
}
