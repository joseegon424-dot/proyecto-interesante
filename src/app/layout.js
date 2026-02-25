import "./globals.css";

import ClientLayout from "@/client-layout";

import { ViewTransitions } from "next-view-transitions";

export const metadata = {
  title: "WuWei Studio — xxx",
  description: "Plantilla de Sitio Web de Estudio Creativo MWT — xxx",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <ViewTransitions>
          <ClientLayout>{children}</ClientLayout>
        </ViewTransitions>
      </body>
    </html>
  );
}
