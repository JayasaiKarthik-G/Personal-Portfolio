import { useState } from "react";

import {
  Alert,
  Box,
  Button,
  Paper,
  Snackbar,
  Stack,
  TextField
} from "@mui/material";

import SendRoundedIcon from "@mui/icons-material/SendRounded";
import emailjs from "@emailjs/browser";

import MotionWrapper from "../../components/animations/MotionWrapper";
import SlideUp from "../../components/animations/SlideUp";
import FadeIn from "../../components/animations/FadeIn";

const initialState = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

function ContactForm() {
  const [form, setForm] = useState(initialState);

  const [loading, setLoading] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "success",
    message: ""
  });

  const handleChange = ({ target }) => {
    setForm((prev) => ({
      ...prev,
      [target.name]: target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const {
      name,
      email,
      subject,
      message
    } = form;

    if (
      !name.trim() ||
      !email.trim() ||
      !subject.trim() ||
      !message.trim()
    ) {
      setSnackbar({
        open: true,
        severity: "error",
        message: "Please fill in all fields."
      });

      return;
    }

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      setSnackbar({
        open: true,
        severity: "error",
        message: "Please enter a valid email address."
      });

      return;
    }

    try {
      setLoading(true);

      // Replace this with EmailJS or your backend API later
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      console.log(form);

      setSnackbar({
        open: true,
        severity: "success",
        message: "Message sent successfully."
      });

      setForm(initialState);
    } catch {
      setSnackbar({
        open: true,
        severity: "error",
        message: "Failed to send message."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <MotionWrapper>
      <>
        <SlideUp>
          <Paper
            elevation={0}
            sx={{
              p: 4,
              borderRadius: 4,
              border: "1px solid",
              borderColor: "divider"
            }}
          >
            <Box
              component="form"
              onSubmit={handleSubmit}
            >
              <Stack spacing={3}>
                <TextField
                  fullWidth
                  required
                  label="Full Name"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                />

                <TextField
                  fullWidth
                  required
                  label="Email Address"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                />

                <TextField
                  fullWidth
                  required
                  label="Subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                />

                <TextField
                  fullWidth
                  required
                  multiline
                  rows={6}
                  label="Message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                />

                <Button
                  type="submit"
                  variant="contained"
                  size="large"
                  startIcon={<SendRoundedIcon />}
                  disabled={loading}
                  sx={{
                    py: 1.5,
                    borderRadius: 3,
                    textTransform: "none",
                    fontWeight: 600
                  }}
                >
                  {loading
                    ? "Sending..."
                    : "Send Message"}
                </Button>
              </Stack>
            </Box>
          </Paper>
        </SlideUp>

        <Snackbar
          open={snackbar.open}
          autoHideDuration={3000}
          onClose={() =>
            setSnackbar((prev) => ({
              ...prev,
              open: false
            }))
          }
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "right"
          }}
        >
          <Alert
            variant="filled"
            severity={snackbar.severity}
            onClose={() =>
              setSnackbar((prev) => ({
                ...prev,
                open: false
              }))
            }
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </>
    </MotionWrapper>
  );
}

export default ContactForm;