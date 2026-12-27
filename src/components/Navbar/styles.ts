import { AppBar, Toolbar, Typography } from "@mui/material";
import Link from "next/link";
import { purple } from "@mui/material/colors";
import { styled } from "@mui/material/styles";

export const StyledAppBar = styled(AppBar)(({ theme }) => ({
  background:
    theme.palette.mode === "light"
      ? "rgba( 255, 255, 255, 0.25 )"
      : "rgba(0, 30, 60, 0.85)",
  border: "1px solid rgba( 255, 255, 255, 0.18 )",
  borderRadius: theme.shape.borderRadius,
  margin: `${theme.spacing(2)} auto 0`,
  padding: 3,
  backdropFilter: "blur(10px)",
  width: "95%",
  left: "50%",
  transform: "translateX(-50%)",
}));

export const StyledToolbar = styled(Toolbar)({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
});

export const StyledNavLogo = styled(Typography)({
  fontFamily: "var(--font-montserrat), sans-serif",
  fontWeight: 800,
}) as typeof Typography; // keeps the component prop

export const NavLink = styled(Link)(({ theme }) => ({
  color:
    theme.palette.mode === "light"
      ? theme.palette.common.black
      : theme.palette.common.white,
  textDecoration: "none",
  display: "inline-block",
  alignItems: "center",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: 14,
  marginRight: 15,
  marginLeft: 15,
  position: "relative",
  transition: "all 0.7s ease-in-out",
  "&:before": {
    content: "''",
    position: "absolute",
    width: "0",
    height: "2px",
    bottom: "-3px",
    left: "0%",
    transform: "translate(0%,0%)",
    backgroundColor:
      theme.palette.mode === "light"
        ? theme.palette.getContrastText(purple[100])
        : theme.palette.getContrastText(purple[400]),
    visibility: "hidden",
    transition: "all 0.5s ease-in-out",
  },
  "&:hover:before": {
    visibility: "visible",
    width: "100%",
  },
  "&.active": {
    color:
      theme.palette.mode === "light"
        ? theme.palette.primary.dark
        : theme.palette.primary.light,
  },
}));
