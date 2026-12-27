"use client";

import { useState, type FormEvent } from "react";
import { Box, Button, InputAdornment, TextField } from "@mui/material";
import { toast } from "react-toastify";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import PersonIcon from "@mui/icons-material/Person";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

const ContactForm = () => {
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSending) return;

    const form = e.currentTarget;
    setIsSending(true);

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_SERVICE_ID ?? "",
        process.env.NEXT_PUBLIC_TEMPLETE_ID ?? "",
        form,
        { publicKey: process.env.NEXT_PUBLIC_USER_ID },
      );
      // Only clear the form once the message has actually been sent
      form.reset();
      toast.success("Message sent successfully", {
        position: "bottom-right",
      });
    } catch (error) {
      console.error(
        "Contact form failed to send:",
        error instanceof EmailJSResponseStatus ? error.text : error,
      );
      toast.error(
        "There was an error sending your message, please try again later",
        { position: "bottom-right" },
      );
    } finally {
      setIsSending(false);
    }
  };

  return (
    <Box component="form" onSubmit={sendEmail}>
      <TextField
        id="contact-name"
        label="Name"
        type="text"
        name="user_name"
        autoComplete="name"
        variant="outlined"
        fullWidth
        margin="dense"
        required
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="start">
                <PersonIcon />
              </InputAdornment>
            ),
          },
        }}
      />
      <TextField
        id="contact-email"
        label="Email"
        type="email"
        name="user_email"
        autoComplete="email"
        variant="outlined"
        fullWidth
        margin="dense"
        required
        slotProps={{
          input: {
            endAdornment: (
              <InputAdornment position="start">
                <EmailRoundedIcon />
              </InputAdornment>
            ),
          },
        }}
      />
      <TextField
        id="contact-message"
        label="Message"
        type="text"
        name="message"
        multiline
        rows={5}
        variant="outlined"
        fullWidth
        margin="dense"
        required
      />

      <Button
        variant="contained"
        type="submit"
        disabled={isSending}
        sx={{
          width: "100%",
          p: 2,
          fontSize: 15,
          // The main colour is too pale behind white text
          bgcolor: (theme) =>
            theme.palette.mode === "light" ? "primary.dark" : "primary.main",
        }}
        disableElevation
        endIcon={<ArrowOutwardIcon />}
      >
        {isSending ? "Sending..." : "Send"}
      </Button>
    </Box>
  );
};

export default ContactForm;
