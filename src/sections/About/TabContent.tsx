import { Box, Typography, Link } from "@mui/material";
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
      variant="body1"
      sx={{
        fontWeight: 600,
      }}
    >
      {title} <Link underline="hover">{link}</Link>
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
    <Box sx={{ mt: 2 }}>
      {items.map(({ content }) => (
        <StyledIcon key={content}>
          <ArrowRightRoundedIcon color="primary" />
          <Typography>{content}</Typography>
        </StyledIcon>
      ))}
    </Box>
  </Box>
);

export default TabContent;
