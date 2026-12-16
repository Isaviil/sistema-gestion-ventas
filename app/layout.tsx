import type { Metadata } from "next";
import "./styles/global.scss";
import Providers from "./providers";

export const metadata: Metadata = {
  title: {
    default: "Axon | Gestión Comercial",
    template: "%s | Axon",
  },
  description: "Sistema de gestión comercial e inventario",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
