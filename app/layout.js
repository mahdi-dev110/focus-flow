import { Space_Grotesk, Inter } from "next/font/google";
import Provider from './Provider'
import OfflineStatus from "@/components/OfflineStatus";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-body",
});

export const metadata = {
  metadataBase: new URL("https://focus-flow-ten-flame.vercel.app"),
  title: {
    default: "Focus flow  Plan, Focus, and Track Your Productivity",
    template: "%s | Focus-flow",
  },
  description:
  "Focus-flow is a simple productivity app that helps you plan your day, run distraction-free focus sessions, and track your progress over time.",
  keywords: [
    "task management app",
    "focus timer",
    "productivity app",
    "pomodoro technique",
    "focus sessions",
    "daily planner",
    "habit tracking",
  ],
  authors: [
    {
      name: "Muntazir Mahdi",
      url: "https://mahdi-porfolio.pages.dev",
    },
  ],
  creator: "Muntazir Mahdi",
  publisher: "Muntazir Mahdi",
  applicationName: "Focus-flow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://focus-flow-ten-flame.vercel.app",
    siteName: "Focus-flow",
    title: "Focus-flow — Plan, Focus, and Track Your Productivity",
    description:
      "Plan your day, run distraction-free focus sessions, and track your progress — all in one simple productivity app.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Focus-flow — productivity app",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Focus-flow — Plan, Focus, and Track Your Productivity",
    description:
      "Plan your day, run distraction-free focus sessions, and track your progress — all in one simple productivity app.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Focus-flow",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web",
    description:
      "A productivity app that helps you plan your day, run distraction-free focus sessions, and track your progress over time.",
    author: {
      "@type": "Person",
      name: "Muntazir Mahdi",
      url: "https://mahdi-porfolio.pages.dev",
      sameAs: [
        "https://github.com/mahdi-dev110",
        "https://www.linkedin.com/in/mahdi-dev110",
        "https://www.instagram.com/mahdi.dev110",
      ],
    },
  };

  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Provider>
          <OfflineStatus />
          {children}
        </Provider>
      </body>
    </html>
  );
}
