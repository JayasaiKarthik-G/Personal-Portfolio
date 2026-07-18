import KeyboardDoubleArrowDownRoundedIcon from "@mui/icons-material/KeyboardDoubleArrowDownRounded";
import { Box } from "@mui/material";

function ScrollIndicator() {
  return (
    <Box
      onClick={() =>
        document
          .getElementById("about")
          ?.scrollIntoView({
            behavior: "smooth"
          })
      }
      sx={{
        position: "absolute",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        cursor: "pointer",
        display: {
          xs: "none",
          md: "flex"
        },
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
        zIndex: 5
      }}
    >
      <Box
        sx={{
          width: 34,
          height: 56,
          borderRadius: 20,
          border: "2px solid",
          borderColor: "primary.main",
          display: "flex",
          justifyContent: "center",
          pt: 1
        }}
      >
        <Box
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor: "primary.main",
            animation: "scrollDot 1.6s infinite",

            "@keyframes scrollDot": {
              "0%": {
                transform: "translateY(0)",
                opacity: 1
              },
              "100%": {
                transform: "translateY(22px)",
                opacity: 0
              }
            }
          }}
        />
      </Box>

      <KeyboardDoubleArrowDownRoundedIcon
        sx={{
          color: "primary.main",
          animation: "arrowBounce 1.6s infinite",

          "@keyframes arrowBounce": {
            "0%,100%": {
              transform: "translateY(0)"
            },
            "50%": {
              transform: "translateY(8px)"
            }
          }
        }}
      />
    </Box>
  );
}

export default ScrollIndicator;