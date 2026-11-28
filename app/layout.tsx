import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";
import CommandPalette from "@/components/CommandPalette";
import Header from "@/components/Header";
import ParallaxBackground from "@/components/ParallaxBackground";
import AiChatbotWidget from "@/components/AiChatbotWidget";

export const metadata: Metadata = {
  title: "Rishabh Kankariya — Cloud & DevOps Architect",
  description:
    "Cloud & DevOps Architect portfolio of Rishabh Kankariya — Multi-tier AWS & Azure Infrastructure, Kubernetes Orchestration, Terraform IaC, and CI/CD Automation.",
  icons: {
    icon: "/images/rk.png",
    shortcut: "/images/rk.png",
    apple: "/images/rk.png",
  },
};

const themeInitScript = `
(function(){
  try {
    var stored = localStorage.getItem('color-scheme') || localStorage.getItem('theme');
    var meta = document.querySelector('meta[name="color-scheme"]');
    if (meta && (stored === 'light' || stored === 'dark')) {
      meta.setAttribute('content', stored);
    }
    var dark = stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.classList.toggle('light', !dark);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased max-w-full bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-200">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <SmoothScroll>
            <ParallaxBackground />
            <CommandPalette />
            <CustomCursor />
            <Header />
            {children}
            <AiChatbotWidget />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
