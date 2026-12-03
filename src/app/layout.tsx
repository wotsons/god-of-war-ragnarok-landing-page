import type { Metadata } from "next";

import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  // Share images need absolute addresses.
  metadataBase: new URL("https://gow-ragnarok-six.vercel.app"),
  title: "God of War Ragnarök — projeto de fã",
  description:
    "Landing page de estudo, sem fins comerciais e sem vínculo com a Sony.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={fontVariables} data-scroll-behavior="smooth">
      <body className="min-h-dvh bg-bg font-body text-body text-text antialiased">
        {children}
      </body>
    </html>
  );
}
