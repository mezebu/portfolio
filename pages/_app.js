// Import dependencies
import React, { useEffect, useSyncExternalStore } from "react";
import Head from "next/head";
import { useRouter } from "next/router";
import { AppCacheProvider } from "@mui/material-nextjs/v16-pagesRouter";
import { AnimatePresence, motion } from "motion/react";
import { ToastContainer } from "react-toastify";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

// Import custom modules
import Layout from "../src/components/Layout/Layout";
import ThemeContext from "../src/ThemeContext";
import themes from "../src/themes";
import {
  clearInitialBackground,
  getSavedTheme,
  saveTheme,
  subscribeToTheme,
} from "../src/themeStorage";

const getServerTheme = () => "default";

export default function MyApp(props) {
  const { Component, pageProps } = props;
  const router = useRouter();

  // "default" while rendering on the server, then the visitor's saved theme
  const selectedTheme = useSyncExternalStore(
    subscribeToTheme,
    getSavedTheme,
    getServerTheme
  );

  // Once the saved theme is on screen, drop the background set in _document
  useEffect(() => {
    if (selectedTheme === getSavedTheme()) clearInitialBackground();
  }, [selectedTheme]);

  return (
    <React.StrictMode>
      <AppCacheProvider {...props}>
        <Head>
          <meta name="viewport" content="initial-scale=1, width=device-width" />
        </Head>
        <ThemeContext.Provider value={{ handleThemeChange: saveTheme, selectedTheme }}>
          <ThemeProvider theme={themes[selectedTheme] || themes.default}>
            <CssBaseline />
            <AnimatePresence mode="wait">
              <motion.div
                key={router.route}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  ease: "easeInOut",
                  duration: 0.7,
                  times: [0, 0.5, 0.6, 0.7],
                }}
              >
                <Layout>
                  <React.Fragment>
                    <Component {...pageProps} />
                    <ToastContainer />
                  </React.Fragment>
                </Layout>
              </motion.div>
            </AnimatePresence>
          </ThemeProvider>
        </ThemeContext.Provider>
      </AppCacheProvider>
    </React.StrictMode>
  );
}
