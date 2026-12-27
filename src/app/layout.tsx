import type { Metadata, Viewport } from "next";
import { Montserrat, Work_Sans } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ToastContainer } from "react-toastify";

import Layout from "@/components/Layout/Layout";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/data/site";
import ThemeRegistry from "@/theme/ThemeRegistry";
import { initialThemeScript } from "@/theme/initialThemeScript";
import { palettes } from "@/theme/palettes";

const workSans = Work_Sans({
  subsets: ["latin"],
  variable: "--font-work-sans",
});
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Henry Ezeigwe | Software Developer",
    template: "Henry Ezeigwe | %s",
  },
  description: SITE_DESCRIPTION,
  // "./" is each page's own address
  alternates: { canonical: "./" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IE",
    url: "./",
  },
  twitter: { card: "summary_large_image" },
  icons: "/hlogo.svg",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE_NAME,
  jobTitle: "Software Developer",
  url: SITE_URL,
  sameAs: [
    "https://github.com/mezebu",
    "https://www.linkedin.com/in/henry-ezeigwe",
  ],
};

export const viewport: Viewport = {
  themeColor: palettes.default.primary.main,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${workSans.variable} ${montserrat.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialThemeScript }} />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <AppRouterCacheProvider>
          <ThemeRegistry>
            <Layout>{children}</Layout>
            <ToastContainer />
          </ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
