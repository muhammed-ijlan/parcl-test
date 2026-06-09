import React, { FC } from "react";
import { Box, Typography, useTheme } from "@mui/material";
import Container from "@mui/material/Container";
import { FooterLogo } from "../logo/FooterLogo";

const Footer: FC = () => {
  const theme  = useTheme();
  const isDark = theme.palette.mode === "dark";

  const gradient = isDark
    ? "linear-gradient(to bottom, #0d1e25, #005f73)"
    : "linear-gradient(to bottom, #173039, #00b4c9)";

  const helpBg   = isDark ? "rgba(255,255,255,0.08)" : "#ffffff";
  const helpText = isDark ? "#00dbe3" : "#00c1c9";

  return (
    <Box
      component="footer"
      sx={{ background: gradient, transition: "background 0.3s ease" }}
    >
      <Container sx={{ [theme.breakpoints.up("sm")]: { maxWidth: "1400px" } }}>
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            py: { xs: 3, md: 2 },
          flexDirection: { xs: "column", sm: "row" },
          gap: { xs: 2, sm: 0 },
          }}
        >
          <FooterLogo />

          <Box
            sx={{
              width: "324px",
              height: "45px",
              borderRadius: "6px",
              backgroundColor: helpBg,
              border: isDark ? "1px solid rgba(0,219,227,0.3)" : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transition: "background-color 0.3s ease, border-color 0.3s ease",
              "&:hover": {
                backgroundColor: isDark ? "rgba(255,255,255,0.14)" : "#f0fdff",
              },
            }}
          >
            <Typography
              sx={{
                color: helpText,
                fontSize: "30px",
                fontWeight: "bold",
                lineHeight: 1,
                transition: "color 0.25s ease",
              }}
            >
              HELP
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
