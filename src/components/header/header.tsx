import React, { FC, useState } from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import useMediaQuery from "@mui/material/useMediaQuery";
import { Navigation } from "../navigation";
import { useTheme } from "@mui/material/styles";
import { Menu, Close } from "@mui/icons-material";
import { Logo } from "../logo/logo";

const Header: FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme    = useTheme();
  const isDark   = theme.palette.mode === "dark";
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));

  const headerBg     = isDark ? "#0d1e25" : "#173039";
  const mobileMenuBg = isDark ? "#0d1e25" : "#173039";

  return (
    <Box
      component="header"
      sx={{ backgroundColor: headerBg, transition: "background-color 0.3s ease", position: "relative", zIndex: 1100 }}
    >
      <Container sx={{ [theme.breakpoints.up("sm")]: { maxWidth: "1400px" } }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: "88px",
            gap: 2,
          }}
        >
          {/* Logo */}
          <Logo />

          {/* Desktop nav */}
          <Box sx={{ display: { xs: "none", lg: "flex" }, alignItems: "center" }}>
            <Navigation />
          </Box>

          {/* Mobile hamburger */}
          <Box sx={{ display: { xs: "flex", lg: "none" }, ml: "auto" }}>
            <IconButton
              onClick={() => setMobileOpen(v => !v)}
              aria-label="open navigation menu"
              sx={{ color: "white" }}
            >
              <Menu />
            </IconButton>
          </Box>
        </Box>
      </Container>

      {/* Mobile drawer overlay */}
      {isMobile && (
        <Box
          sx={{
            display: mobileOpen ? "flex" : "none",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "fixed",
            inset: 0,
            backgroundColor: mobileMenuBg,
            zIndex: 1200,
            pt: 8,
            pb: 6,
            gap: 1,
            transition: "opacity 0.3s ease",
          }}
        >
          <IconButton
            onClick={() => setMobileOpen(false)}
            aria-label="close navigation menu"
            sx={{ position: "absolute", top: 16, right: 16, color: "white" }}
          >
            <Close />
          </IconButton>
          <Navigation onNavigate={() => setMobileOpen(false)} />
        </Box>
      )}
    </Box>
  );
};

export default Header;
