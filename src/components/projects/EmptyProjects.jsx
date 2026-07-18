import {
  Box,
  Button,
  Paper,
  Typography
} from "@mui/material";

import FolderOffRoundedIcon from "@mui/icons-material/FolderOffRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";

import { useDispatch } from "react-redux";

import { setCategory } from "../../features/projects/projectsSlice";

function EmptyProjects() {
  const dispatch = useDispatch();

  return (
    <Paper
      elevation={0}
      sx={{
        mt: 2,
        p: {
          xs: 4,
          sm: 6
        },
        borderRadius: 5,
        border: "1px solid",
        borderColor: "divider",
        textAlign: "center",
        overflow: "hidden",
        position: "relative",

        background:
          "linear-gradient(180deg, rgba(0,229,255,.05), transparent)",

        transition: ".35s",

        "&:hover": {
          transform: "translateY(-4px)",
          boxShadow: "0 18px 40px rgba(0,0,0,.12)"
        }
      }}
    >
      {/* Glow */}
      <Box
        sx={{
          position: "absolute",
          width: 180,
          height: 180,
          borderRadius: "50%",
          bgcolor: "primary.main",
          opacity: 0.08,
          filter: "blur(70px)",
          top: -60,
          left: "50%",
          transform: "translateX(-50%)"
        }}
      />

      <Box
        sx={{
          position: "relative",
          zIndex: 1
        }}
      >
        <FolderOffRoundedIcon
          sx={{
            fontSize: 72,
            color: "primary.main",
            mb: 2
          }}
        />

        <Typography
          variant="h5"
          fontWeight={700}
          gutterBottom
        >
          No Projects Found
        </Typography>

        <Typography
          color="text.secondary"
          sx={{
            maxWidth: 520,
            mx: "auto",
            lineHeight: 1.8,
            mb: 4
          }}
        >
          There are currently no projects available in this
          category. More exciting projects will be added soon.
        </Typography>

        <Button
          variant="contained"
          startIcon={<RefreshRoundedIcon />}
          onClick={() => dispatch(setCategory("All"))}
          sx={{
            px: 4,
            py: 1,
            borderRadius: 50,
            textTransform: "none",
            fontWeight: 600
          }}
        >
          View All Projects
        </Button>
      </Box>
    </Paper>
  );
}

export default EmptyProjects;