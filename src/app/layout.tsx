import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "God of War Ragnarök — projeto de fã",
  description:
    "Landing page de estudo, sem fins comerciais e sem vínculo com a Sony.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR">
      <body className="min-h-dvh bg-bg text-text antialiased">{children}</body>
    </html>
  );
}
