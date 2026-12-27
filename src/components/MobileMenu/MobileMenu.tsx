import { AnimatePresence, motion } from "motion/react";
import { Button } from "@mui/material";

import Link from "next/link";

import { navLinks } from "@/data/navigation";
import { StyledPaper } from "./styles";

interface MobileMenuProps {
  onNavigate: () => void;
}

const MobileMenu = ({ onNavigate }: MobileMenuProps) => {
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
          {navLinks.map(({ title, page }) => (
            <Button
              component={Link}
              key={page}
              href={page}
              onClick={onNavigate}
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
