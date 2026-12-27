import { Typography } from "@mui/material";

const TypographyBlock = ({ content }: { content: string }) => (
  <Typography variant="body1" gutterBottom>
    {content}
  </Typography>
);

export default TypographyBlock;
