import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@mui/material";

import Link from "next/link";

import { StyledPaper } from "./styles";

const links = [
  {
    title: "Home",
    page: "/",
  },
  {
    title: "Projects",
    page: "/projects",
  },
  {
    title: "Contact",
    page: "/contact",
  },
];

const MobileMenu = () => {
  return (
    <AnimatePresence mode="sync">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.2,
          type: "tween",
        }}
      >
        <StyledPaper>
          {links.map(({ title, page }) => (
            <Button
              component={Link}
              key={page}
              href={page}
              variant="text"
              sx={{
                m: 3,
                color: (theme) =>
                  theme.palette.mode === "light" ? "black" : "white",
              }}
            >
              {title}
            </Button>
          ))}
        </StyledPaper>
      </motion.div>
    </AnimatePresence>
  );
};

export default MobileMenu;
