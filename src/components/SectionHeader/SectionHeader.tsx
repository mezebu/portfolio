import { Box, Typography } from "@mui/material";

interface SectionHeaderProps {
  title: string;
  subTitle: string;
}

const SectionHeader = ({ title, subTitle }: SectionHeaderProps) => {
  return (
    <Box sx={{ mt: 7, mb: 5 }}>
      <Typography
        variant="button"
        sx={{
          color: "text.primary",
          fontSize: 11,
          letterSpacing: 3,
        }}
      >
        {subTitle}
      </Typography>
      <Typography
        component="h2"
        sx={{ fontWeight: 700, letterSpacing: 3 }}
        variant="h6"
      >
        {title}
      </Typography>
    </Box>
  );
};

export default SectionHeader;
