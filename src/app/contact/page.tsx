import type { Metadata } from "next";
import { Box, Grid, Toolbar, Typography } from "@mui/material";

import ContactForm from "@/components/ContactForm/ContactForm";
import Socials from "@/components/Socials/Socials";

export const metadata: Metadata = {
  title: "Contact Me",
  description:
    "Get in touch with Henry Ezeigwe, Software Developer, by contact form, email, GitHub or LinkedIn.",
};

export default function ContactPage() {
  return (
    <Box>
      <Box
        sx={{
          display: {
            xs: "flex",
            alignItems: "center",
            flexDirection: "column",
            md: "block",
          },
        }}
      >
        <Typography
          variant="subtitle2"
          sx={{
            color: "text.secondary",
            fontSize: 11,
            letterSpacing: 3,
          }}
        >
          Get In Touch
        </Typography>
        <Typography
          component="h1"
          sx={{ fontWeight: 700, letterSpacing: 2 }}
          variant="h6"
        >
          {"I'D"} LOVE TO COLLABORATE
        </Typography>
      </Box>

      <Box sx={{ my: 5 }}>
        <Typography sx={{ fontWeight: 500 }} variant="body1">
          Thank you for taking the time to browse through my work. If you have
          any questions or comments about my projects, please feel free to reach
          out to me using the contact form and links below. I would be more than
          happy to discuss my work and answer any questions you may have. Thank
          you for your interest in my portfolio, and I look forward to hearing
          from you soon.
        </Typography>
      </Box>
      <Toolbar />

      <Grid container spacing={5}>
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <Socials />
        </Grid>
        <Grid
          size={{
            xs: 12,
            md: 6,
          }}
        >
          <ContactForm />
        </Grid>
      </Grid>

      <Toolbar />
    </Box>
  );
}
