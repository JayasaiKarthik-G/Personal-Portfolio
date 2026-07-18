import { Paper } from "@mui/material";

function ContactMap() {
  return (
    <Paper
      elevation={0}
      sx={{
        mt: 5,
        overflow: "hidden",
        borderRadius: 4,
        border: "1px solid",
        borderColor: "divider",
        height: {
          xs: 250,
          sm: 300,
          md: 340
        }
      }}
    >
      <iframe
        title="Google Map"
        src="https://maps.google.com/maps?q=Hyderabad&t=&z=10&ie=UTF8&iwloc=&output=embed"
        loading="lazy"
        allowFullScreen
        style={{
          width: "100%",
          height: "100%",
          border: "none",
          display: "block"
        }}
      />
    </Paper>
  );
}

export default ContactMap;