import React from "react";
import { Typography, useTheme } from "@mui/material";

interface Props {
  children: React.ReactNode;
}

const Text1 = ({ children }: Props) => {
  const theme = useTheme();
  return (
    <Typography
      sx={{
        fontSize: "24px",
        lineHeight: "48px",
        color: theme.palette.text.primary,
        fontWeight: 400,
      }}
    >
      {children}
    </Typography>
  );
};

export default Text1;
