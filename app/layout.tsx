import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sweetie Cakes | Little Cakes, Big Happiness",
  description: "Toko cake online dengan kue manis yang dibuat sepenuh hati."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
