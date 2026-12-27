import type { ReactNode } from "react";
import { Box, Container, Toolbar } from "@mui/material";

import NavBar from "@/components/Navbar/Navbar";
import ScrollToTop from "@/components/ScrollToTop/ScrollToTop";
import { Footer } from "@/sections";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <Box>
      <NavBar />
      <Toolbar />
      <Container maxWidth="lg">
        <main>{children}</main>
        <ScrollToTop />
      </Container>
      <Footer />
    </Box>
  );
};

export default Layout;
