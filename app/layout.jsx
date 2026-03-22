import { ChatWidget } from "@/components/chat-widget";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

import "./globals.css";

export const metadata = {
  title: "Musklaay | Art experiences",
  description:
    "Premium art experiences for events and beautifully packed DIY kits by Musklaay.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="page-background">
          <Header />
          <main>{children}</main>
          <Footer />
          <ChatWidget />
        </div>
      </body>
    </html>
  );
}
