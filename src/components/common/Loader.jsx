import { Box, CircularProgress, Typography } from "@mui/material";

function Loader({
  text = "Loading..."
}) {
  return (
    <Box
      sx={{
        minHeight: 300,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 3
      }}
    >
      <CircularProgress
        size={60}
        thickness={4}
      />

      <Typography
        color="text.secondary"
      >
        {text}
      </Typography>
    </Box>
  );
}

export default Loader;