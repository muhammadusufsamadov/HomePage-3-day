import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marketplace",
  description: "Multilingual Marketplace with English, Russian, and Tajik support",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
