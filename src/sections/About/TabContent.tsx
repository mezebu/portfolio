import { Box, Typography } from "@mui/material";
import ArrowRightRoundedIcon from "@mui/icons-material/ArrowRightRounded";
import { StyledIcon } from "./styles";

interface TabContentProps {
  title: string;
  link: string;
  date: string;
  items: { content: string }[];
}

const TabContent = ({ title, link, date, items }: TabContentProps) => (
  <Box>
    <Typography
      component="h4"
      variant="body1"
      sx={{
        fontWeight: 600,
      }}
    >
      {title}{" "}
      <Box
        component="span"
        sx={{
          color: (theme) =>
            theme.palette.mode === "light"
              ? theme.palette.primary.dark
              : theme.palette.primary.light,
        }}
      >
        {link}
      </Box>
    </Typography>
    <Typography
      gutterBottom
      sx={{
        color: "text.secondary",
        fontSize: 10,
        letterSpacing: 2,
      }}
    >
      {date}
    </Typography>
    <Box component="ul" sx={{ mt: 2, mb: 0, p: 0 }}>
      {items.map(({ content }) => (
        <StyledIcon component="li" key={content}>
          <ArrowRightRoundedIcon color="primary" />
          <Typography>{content}</Typography>
        </StyledIcon>
      ))}
    </Box>
  </Box>
);

export default TabContent;
