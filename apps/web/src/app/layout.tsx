import type { Metadata } from "next";
import { brand } from "@forge/shared";

// Заглушка до фазы 02. Бренд и токены — только из @forge/shared (AGENTS.md, правило 6).
export const metadata: Metadata = {
  title: brand.name,
  description: brand.slogan,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
