import React from "react";
import { Box, Typography } from "@mui/material";
import { COLORS, goldText } from "./tokens";

export function Eyebrow({ children, dark = false, center = false }) {
  const color = dark ? COLORS.gold : COLORS.maroon;
  const rule = <Box sx={{ width: 34, height: "1px", bgcolor: color, opacity: 0.7 }} />;

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: center ? "center" : "flex-start",
        gap: 1.5,
        mb: 2.5,
      }}
    >
      {rule}
      <Typography
        sx={{
          color,
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
        }}
      >
        {children}
      </Typography>
      {center ? rule : null}
    </Box>
  );
}

export default function SectionHeader({
  eyebrow,
  title,
  accent,
  suffix,
  description,
  dark = false,
  center = false,
}) {
  return (
    <Box
      sx={{
        textAlign: center ? "center" : "left",
        maxWidth: center ? 760 : "none",
        mx: center ? "auto" : 0,
      }}
    >
      <Eyebrow dark={dark} center={center}>
        {eyebrow}
      </Eyebrow>
      <Typography
        variant="h2"
        sx={{
          fontSize: { xs: 36, sm: 46, md: 56 },
          fontWeight: 500,
          lineHeight: 1.08,
          color: dark ? COLORS.ivory : COLORS.ink,
        }}
      >
        {title}{" "}
        <Box
          component="span"
          sx={dark ? goldText : { fontStyle: "italic", color: COLORS.maroon }}
        >
          {accent}
        </Box>
        {suffix ? ` ${suffix}` : null}
      </Typography>
      {description ? (
        <Typography
          sx={{
            mt: 2.5,
            mx: center ? "auto" : 0,
            maxWidth: 560,
            fontSize: { xs: 14.5, md: 16 },
            lineHeight: 1.9,
            color: dark ? "rgba(250,246,239,0.68)" : "rgba(42,21,23,0.68)",
          }}
        >
          {description}
        </Typography>
      ) : null}
    </Box>
  );
}
