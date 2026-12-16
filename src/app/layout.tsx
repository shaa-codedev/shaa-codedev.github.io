import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteTitle = "E. Shanmugam | Full-Stack .NET & React Developer • SQL & Power BI";
const siteDescription =
  "Executive engineering portfolio of E. Shanmugam — Software Engineer at Infosys specializing in .NET, React.js, MS-SQL Server, and Power BI end-to-end delivery.";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F0F9FF" },
    { media: "(prefers-color-scheme: dark)", color: "#0B1120" },
  ],
};

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "E. Shanmugam",
    "Software Engineer",
    "Infosys",
    "Full-Stack .NET Developer",
    "React.js Developer",
    "MS-SQL Server",
    "Power BI Specialist",
    "ASP.NET Core MVC",
    "Enterprise Engineering Portfolio",
  ],
  authors: [{ name: "E. Shanmugam" }],
  creator: "E. Shanmugam",
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: siteTitle,
    description: siteDescription,
    siteName: "E. Shanmugam — Engineering Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var prefersLight = window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches;
    var theme = stored ? stored : (prefersLight ? "light" : "dark");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {
    document.documentElement.classList.add("dark");
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${plusJakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-hidden antialiased">
        {children}
      </body>
    </html>
  );
}
