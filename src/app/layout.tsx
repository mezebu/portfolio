import type { Metadata, Viewport } from "next";
import { Montserrat, Work_Sans } from "next/font/google";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import { ToastContainer } from "react-toastify";

import Layout from "@/components/Layout/Layout";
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
  title: {
    default: "Henry Ezeigwe | Portfolio",
    template: "Henry Ezeigwe | %s",
  },
  icons: "/hlogo.svg",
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
