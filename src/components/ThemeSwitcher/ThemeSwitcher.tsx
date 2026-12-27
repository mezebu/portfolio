import { Typography, Divider, Grid, MenuItem } from "@mui/material";

import { StyledMenu, StyledMenuContainer } from "./styles";
import { FlexAlignCenter, FlexCenter } from "@/styles/globalStyles";
import type { ThemeName } from "@/theme/palettes";
import { saveTheme, useSelectedTheme } from "@/theme/themeStorage";

const items: { name: string; mode: ThemeName }[] = [
  { name: "Default", mode: "default" },
  { name: "Red", mode: "red" },
  { name: "Blue", mode: "blue" },
  { name: "Green", mode: "green" },
  { name: "Orange", mode: "orange" },
  { name: "Dark", mode: "dark" },
];

interface ThemeSwitcherProps {
  openThemeMenu: HTMLElement | null;
  handleClose: () => void;
  open: boolean;
}

const ThemeSwitcher = ({
  openThemeMenu,
  handleClose,
  open,
}: ThemeSwitcherProps) => {
  const selectedTheme = useSelectedTheme();
  const themePicked =
    selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1);

  return (
    <StyledMenu
      id="theme-menu"
      slotProps={{ list: { "aria-labelledby": "theme-button" } }}
      anchorEl={openThemeMenu}
      open={open}
      onClose={handleClose}
    >
      <FlexCenter sx={{ p: 2 }}>
        <Typography variant="subtitle1"> Choose Theme</Typography>
      </FlexCenter>
      <Divider />

      <Grid container>
        {items.map(({ name, mode }) => (
          <Grid
            key={mode}
            size={{
              lg: 6,
              md: 6,
              sm: 6,
              xs: 6,
            }}
          >
            <StyledMenuContainer>
              <MenuItem
                sx={{
                  py: 2,
                  display: "flex",
                  justifyContent: "center",
                  height: 90,
                }}
                onClick={() => saveTheme(mode)}
                disableRipple
              >
                {name}
              </MenuItem>
            </StyledMenuContainer>

            <Divider />
          </Grid>
        ))}
      </Grid>
      <FlexAlignCenter sx={{ p: 2 }}>
        <Typography sx={{ mr: 1 }}>{`Selected Theme:  `}</Typography>
        <Typography color="primary"> {themePicked}</Typography>
      </FlexAlignCenter>
    </StyledMenu>
  );
};

export default ThemeSwitcher;
