import { Box, Toolbar, Typography } from "@mui/material";
import PropTypes from "prop-types";

const SectionHeader = ({ title, subTitle }) => {
  return (
    <Box sx={{ mt: 7, mb: 5 }}>
      <Typography
        variant="button"
        sx={{
          color: "text.primary",
          fontSize: 11,
          letterSpacing: 3
        }}>
        {subTitle}
      </Typography>
      <Typography sx={{ fontWeight: 700, letterSpacing: 3 }} variant="h6">
        {title}
      </Typography>
    </Box>
  );
};

export default SectionHeader;

SectionHeader.propTypes = {
  title: PropTypes.string.isRequired,
  subTitle: PropTypes.string.isRequired,
};
