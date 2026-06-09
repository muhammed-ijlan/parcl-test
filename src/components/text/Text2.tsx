import React from "react";
import { Typography, useTheme } from "@mui/material";

interface Props {
  children: React.ReactNode;
}

const Text2 = ({ children }: Props) => {
  const theme = useTheme();
  return (
    <Typography
      sx={{
        fontSize: { xs: "11px", sm: "13px", md: "15px", lg: "19px" },
        lineHeight: { xs: "32px", md: "48px" },
        color: theme.palette.text.primary,
        fontWeight: 400,
      }}
    >
      {children}
    </Typography>
  );
};

export default Text2;
