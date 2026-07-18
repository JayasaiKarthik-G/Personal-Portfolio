import { ThemeProvider, CssBaseline } from "@mui/material";

import { Outlet } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import useThemeMode from "../hooks/useThemeMode";

function MainLayout() {
  const {
    theme,
    themeName,
    setThemeName
  } = useThemeMode();

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      <Navbar
        themeName={themeName}
        setThemeName={setThemeName}
      />

      <Outlet />

      <Footer />
    </ThemeProvider>
  );
}

export default MainLayout;