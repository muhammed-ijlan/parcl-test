import React, { FC } from "react";
import Box from "@mui/material/Box";
import { Link, IconButton, Tooltip, useTheme } from "@mui/material";
import { navigations } from "./navigation.data";
import { useLocation } from "react-router-dom";
import DarkModeOutlinedIcon from "@mui/icons-material/DarkModeOutlined";
import LightModeOutlinedIcon from "@mui/icons-material/LightModeOutlined";
import { useColorMode } from "../../context/ColorModeContext";

type NavigationData = { path: string; label: string };

interface Props {
  onNavigate?: () => void;
}

const Navigation: FC<Props> = ({ onNavigate }) => {
  const location = useLocation();
  const { darkMode, toggleColorMode } = useColorMode();
  const theme  = useTheme();
  const isMobile = !theme.breakpoints.values.lg; // used only for layout direction

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        flexDirection: { xs: "column", lg: "row" },
        flexWrap: "nowrap",
        gap: { xs: 3, lg: 0 },
      }}
    >
      {/* ── Nav links ── */}
      {navigations.map(({ path, label }: NavigationData) => (
        <Box
          key={label}
          component={Link}
          href={path}
          onClick={onNavigate}
          sx={{
            position: "relative",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            color: location.pathname === path ? "primary.main" : "white",
            px: { xs: 0, lg: "18px" },
            lineHeight: "30px",
            letterSpacing: "3px",
            cursor: "pointer",
            textDecoration: "none",
            textTransform: "uppercase",
            fontWeight: 700,
            fontSize: { xs: "22px", lg: "16px" },
            whiteSpace: "nowrap",
            transition: "color 0.2s ease",
            "&:hover": { color: "rgba(255,255,255,0.65)" },
          }}
        >
          {label}
        </Box>
      ))}

      {/* ── Dark / Light toggle ── */}
      <Tooltip title={darkMode ? "Light Mode" : "Dark Mode"} arrow>
        <IconButton
          onClick={toggleColorMode}
          aria-label={darkMode ? "switch to light mode" : "switch to dark mode"}
          sx={{
            mx: { xs: 0, lg: "10px" },
            color: "white",
            width: 40,
            height: 40,
            backgroundColor: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.22)",
            flexShrink: 0,
            transition: "background-color 0.25s ease, transform 0.2s ease",
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.2)",
              transform: "scale(1.1)",
            },
            "& svg": { transition: "transform 0.35s ease" },
          }}
        >
          {darkMode
            ? <LightModeOutlinedIcon sx={{ fontSize: 18 }} />
            : <DarkModeOutlinedIcon  sx={{ fontSize: 18 }} />}
        </IconButton>
      </Tooltip>

      {/* ── Connect Wallet ── */}
      <Box
        sx={{
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          ml: { xs: 0, lg: "12px" },
          px: { xs: "20px", lg: "28px" },
          height: { xs: "42px", lg: "45px" },
          borderRadius: "6px",
          backgroundColor: "#00dbe3",
          color: "white",
          fontSize: { xs: "16px", lg: "17px" },
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "1px",
          whiteSpace: "nowrap",
          width: { xs: "80%", lg: "auto" },
          flexShrink: 0,
          cursor: "pointer",
          transition: "opacity 0.2s ease, transform 0.2s ease",
          "&:hover": { opacity: 0.88, transform: "translateY(-1px)" },
        }}
      >
        Connect Wallet
      </Box>
    </Box>
  );
};

export default Navigation;
