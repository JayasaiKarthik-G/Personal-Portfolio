import {
  IconButton,
  Paper,
  Stack,
  Typography
} from "@mui/material";

import socialLinks from "../../features/links/socialLinks";

function SocialLinks() {
  return (
    <Paper
      elevation={0}
      sx={{
        p: { xs: 3, sm: 4 },
        borderRadius: 4,
        bgcolor: "background.paper",
        color: "text.primary",
        border: "1px solid",
        borderColor: "divider",
        transition: ".3s"
      }}
    >
      <Typography
        variant="h6"
        fontWeight={700}
        sx={{mb:2}}
      >
        Follow Me
      </Typography>

      <Stack
        direction="row"
        spacing={2}
        flexWrap="wrap"
        useFlexGap
      >
        {socialLinks.map((social) => {
          const Icon = social.icon;

          return (
            <IconButton
              key={social.id}
              component="a"
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.name}
              sx={{
                width: { xs: 40, sm: 50 },
                height: { xs: 40, sm: 50 },
                borderRadius: 3,

                bgcolor: "background.default",
                color: "primary.main",

                border: "1px solid",
                borderColor: "divider",

                transition: "all .3s ease",

                "&:hover": {
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  borderColor: "primary.main",
                  transform: "translateY(-5px) scale(1.05)",
                  boxShadow: (theme) =>
                    `0 10px 25px ${theme.palette.primary.main}40`
                }
              }}
            >
              <Icon size={20} />
            </IconButton>
          );
        })}
      </Stack>
    </Paper>
  );
}

export default SocialLinks;