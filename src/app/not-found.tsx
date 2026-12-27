import type { Metadata } from "next";
import Image from "next/image";
import { Box, Button, Typography } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";

import { errorpage } from "@/assets";
import Link from "@/components/Link/Link";
import { FlexJustifyCenter } from "@/styles/globalStyles";

export const metadata: Metadata = { title: "404 - Page Not Found" };

export default function NotFound() {
  return (
    <Box>
      <FlexJustifyCenter>
        <Image
          src={errorpage}
          alt=""
          width={600}
          style={{ maxWidth: "100%", height: "auto" }}
        />
      </FlexJustifyCenter>

      <Box sx={{ my: 2 }}>
        <Typography
          component="h1"
          variant="h6"
          sx={{ fontWeight: 600 }}
          align="center"
          gutterBottom
        >
          Page not found
        </Typography>
        <Typography
          variant="subtitle2"
          align="center"
          gutterBottom
          sx={{
            fontWeight: 600,
          }}
        >
          This page {"doesn't"} exist or has been removed! <br />
          Please go back to the home page
        </Typography>
      </Box>
      <Box sx={{ display: "flex", justifyContent: "center" }}>
        <Button
          variant="contained"
          disableElevation
          startIcon={<ArrowBackRoundedIcon />}
          sx={{ textTransform: "none" }}
          component={Link}
          href="/"
        >
          Back to home page
        </Button>
      </Box>
    </Box>
  );
}
