import { useEffect, useMemo, useState } from "react";
import { createTheme } from "@mui/material/styles";

import typography from "../theme/typography";
import shadows from "../theme/shadows";
import components from "../theme/components";

const themes = {
  dark: {
    mode: "dark",
    primary: "#00E5FF",
    secondary: "#7C4DFF",
    background: "#0F172A",
    paper: "#1E293B"
  },

  light: {
    mode: "light",
    primary: "#1976D2",
    secondary: "#7C4DFF",
    background: "#F5F7FA",
    paper: "#FFFFFF"
  },

  midnight: {
    mode: "dark",
    primary: "#64FFDA",
    secondary: "#448AFF",
    background: "#020617",
    paper: "#111827"
  },

  neon: {
    mode: "dark",
    primary: "#39FF14",
    secondary: "#FF00FF",
    background: "#050505",
    paper: "#181818"
  },

  forest: {
    mode: "dark",
    primary: "#4CAF50",
    secondary: "#81C784",
    background: "#102417",
    paper: "#183024"
  },

  ocean: {
    mode: "dark",
    primary: "#03A9F4",
    secondary: "#00BCD4",
    background: "#071C2F",
    paper: "#102A43"
  }
};

function useThemeMode() {
  const [themeName, setThemeName] = useState(() =>
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    localStorage.setItem("theme", themeName);
  }, [themeName]);

  const theme = useMemo(() => {
    const current = themes[themeName] || themes.dark;

    return createTheme({
      palette: {
        mode: current.mode,

        primary: {
          main: current.primary
        },

        secondary: {
          main: current.secondary
        },

        background: {
          default: current.background,
          paper: current.paper
        }
      },

      typography,
      shadows,
      shape: {
        borderRadius: 4
      },
      components,

    });
  }, [themeName]);

  return {
    theme,
    themeName,
    setThemeName
  };
}

export default useThemeMode;