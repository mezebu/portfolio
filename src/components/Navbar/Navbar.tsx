"use client";

import { useState, type MouseEvent } from "react";
import { usePathname } from "next/navigation";
import { IconButton, Toolbar, Tooltip, Box } from "@mui/material";
import { Squash as Hamburger } from "hamburger-react";
import { motion } from "motion/react";
import Brightness4RoundedIcon from "@mui/icons-material/Brightness4Rounded";

import { StyledAppBar, StyledNavLogo } from "./styles";
import { NavLink, StyledToolbar } from "./styles";
import { FlexAlignCenter } from "@/styles/globalStyles";
import { navLinks } from "@/data/navigation";
import ThemeSwitcher from "@/components/ThemeSwitcher/ThemeSwitcher";
import ProgressBar from "@/components/FramerAnimations/ProgressBar";
import MobileMenu from "@/components/MobileMenu/MobileMenu";
import ElevationScroll from "./ElevationScroll";

const NavBar = () => {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [openThemeMenu, setOpenThemeMenu] = useState<HTMLElement | null>(null);
  const open = Boolean(openThemeMenu);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setOpenThemeMenu(event.currentTarget);
  };
  const handleClose = () => {
    setOpenThemeMenu(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsOpen(false);
      }}
    >
      <ElevationScroll>
        <StyledAppBar color="inherit">
          <ProgressBar />
          <StyledToolbar>
            <StyledNavLogo component="span" variant="h5">
              H.
            </StyledNavLogo>
            <Box
              component="nav"
              aria-label="Main"
              sx={{ display: { xs: "none", md: "flex" } }}
            >
              {navLinks.map(({ page, title }) => (
                <NavLink
                  key={page}
                  href={page}
                  className={pathname === page ? "active" : undefined}
                  aria-current={pathname === page ? "page" : undefined}
                >
                  {title}
                </NavLink>
              ))}
            </Box>

            <ThemeSwitcher {...{ open, handleClose, openThemeMenu }} />

            <FlexAlignCenter sx={{ mr: 2 }}>
              <Box>
                <Tooltip title="Theme">
                  <IconButton
                    id="theme-button"
                    aria-label="Choose theme"
                    aria-controls={open ? "theme-menu" : undefined}
                    aria-haspopup="true"
                    aria-expanded={open ? "true" : undefined}
                    onClick={handleClick}
                  >
                    <Brightness4RoundedIcon />
                  </IconButton>
                </Tooltip>
              </Box>
              <Box sx={{ display: { md: "none" } }}>
                <Hamburger
                  toggled={isOpen}
                  toggle={setIsOpen}
                  size={20}
                  label="Menu"
                />
              </Box>
            </FlexAlignCenter>
          </StyledToolbar>
        </StyledAppBar>
      </ElevationScroll>
      <Toolbar />
      {isOpen && (
        <Box
          component="nav"
          aria-label="Main"
          sx={{ display: { xs: "block", md: "none" } }}
        >
          <MobileMenu onNavigate={() => setIsOpen(false)} />
        </Box>
      )}
    </motion.div>
  );
};

export default NavBar;
