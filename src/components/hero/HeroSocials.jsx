import { IconButton, Stack } from "@mui/material";

import socialLinks from "../../features/links/socialLinks";

function HeroSocials() {
  return (
    <Stack
      direction="row"
      spacing={2}
      sx={{mt: 3}}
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
            sx={(theme) => ({
              width: { xs: 40, sm: 45, md: 50 },
              height: { xs: 40, sm: 45, md: 50 },
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
              color: "primary.main",
              transition: ".3s",

              "&:hover": {
                bgcolor: "primary.main",
                color: "primary.contrastText",
                borderColor: "primary.main",
                transform: "translateY(-5px)",
                boxShadow: `0 10px 30px ${theme.palette.primary.main}55`
              }
            })}
          >
            <Icon size={20} />
          </IconButton>
        );
      })}
    </Stack>
  );
}

export default HeroSocials;