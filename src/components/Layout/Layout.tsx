import type { ReactNode } from "react";
import { Box, Container, Toolbar } from "@mui/material";

import NavBar from "@/components/Navbar/Navbar";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import { Footer } from "@/sections";
import { SkipLink } from "./styles";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Box>
      <SkipLink href="#main">Skip to main content</SkipLink>
      <NavBar />
      <Toolbar />
      <Container maxWidth="lg">
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          {children}
        </main>
        <ScrollToTop />
      </Container>
      <Footer />
    </Box>
  );
};

export default Layout;
