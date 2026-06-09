import React, { useMemo } from "react";
import "./App.css";
import "./assets/css/globals.css";
import { CssBaseline, ThemeProvider } from "@mui/material";
import { useRoutes } from "react-router-dom";
import Router from "./routes/Router";
import { createAppTheme } from "./theme";
import { ColorModeProvider, useColorMode } from "./context/ColorModeContext";

const ThemedApp: React.FC = () => {
  const { darkMode } = useColorMode();
  const theme = useMemo(() => createAppTheme(darkMode), [darkMode]);
  const routing = useRoutes(Router);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="App">{routing}</div>
    </ThemeProvider>
  );
};

const App: React.FC = () => (
  <ColorModeProvider>
    <ThemedApp />
  </ColorModeProvider>
);

export default App;
