import { useEffect, useState } from "react";
import KeyboardArrowUpRoundedIcon from "@mui/icons-material/KeyboardArrowUpRounded";
import { Fab, Fade } from "@mui/material";

function ScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <Fade in={visible}>
      <Box
        sx={{
          position: "fixed",
          right: {
            xs: 20,
            md: 36
          },
          bottom: {
            xs: 20,
            md: 36
          },
          zIndex: (theme) => theme.zIndex.tooltip + 1,
        }}
      >
        <Fab
          color="primary"
          size="medium"
          onClick={handleScrollTop}
          sx={{
            boxShadow:
              "0 12px 30px rgba(0,229,255,.35)",

            "&:hover": {
              transform: "translateY(-4px)",
              boxShadow:
                "0 18px 40px rgba(0,229,255,.45)"
            },

            transition: ".3s"
          }}
        >
          <KeyboardArrowUpRoundedIcon />
        </Fab>
      </Box>
    </Fade>
  );
}

export default ScrollTop;