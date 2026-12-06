import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import IconSprite from "@/components/IconSprite";
import SiteNav from "@/components/SiteNav";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], weight: ["400", "500", "600"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://resume-theta-sage.vercel.app"),
  title: { default: "Prakash M S | Technical Lead", template: "%s | Prakash M S" },
  description:
    "Prakash M S, Technical Lead and AI Engineer in Singapore. 15+ years leading enterprise web, mobile and cloud delivery for banking, agritech and technology.",
  openGraph: {
    title: "Prakash M S | Technical Lead & AI Engineer",
    description: "I lead engineering teams that ship banking, agritech and AI platforms. Based in Singapore.",
    images: ["/profile.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#1450b8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body>
        <IconSprite />
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
