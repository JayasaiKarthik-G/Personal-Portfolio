import { Box, Typography } from "@mui/material";
import { useEffect, useState } from "react";

const roles = [
  "Frontend Developer",
  "React Developer",
  "Full Stack Developer"
];

function TypingText() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];

    const timer = setTimeout(() => {
      if (!deleting) {
        const next = current.substring(0, text.length + 1);
        setText(next);

        if (next === current) {
          setTimeout(() => setDeleting(true), 1200);
        }
      } else {
        const next = current.substring(0, text.length - 1);
        setText(next);

        if (next === "") {
          setDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, deleting ? 45 : 90);

    return () => clearTimeout(timer);
  }, [text, deleting, roleIndex]);

  return (
    <Typography
      color="primary.main"
      fontWeight={600}
      sx={{
        display: "flex",
        alignItems: "center",
        flexWrap: "wrap",
        minHeight: {
          xs: 40,
          sm: 50,
          md: 60
        },
        width: "100%",
        maxWidth: 520,
        fontSize: {
          xs: "1.5rem",
          sm: "2rem",
          md: "2.5rem"
        },
        lineHeight: 1.2,
        wordBreak: "break-word",
        mt: 1
      }}
    >
      {text}

      <Box
        component="span"
        sx={{
          ml: 0.3,
          animation: "blink .8s infinite",

          "@keyframes blink": {
            "50%": {
              opacity: 0
            }
          }
        }}
      >
        |
      </Box>
    </Typography>
  );
}

export default TypingText;