import React from "react";
import { Box, Container } from "@mui/material";
import { COLORS } from "./tokens";

const VARIANTS = {
  ivory: { bgcolor: COLORS.ivory },
  white: { bgcolor: "#FFFFFF" },
  onyx: {
    bgcolor: COLORS.onyx,
    backgroundImage:
      "radial-gradient(ellipse 70% 55% at 50% 0%, rgba(201,163,91,0.13), transparent 70%)",
  },
  wine: {
    bgcolor: COLORS.wine,
    backgroundImage:
      "radial-gradient(ellipse 60% 70% at 85% 20%, rgba(128,54,57,0.55), transparent 70%)",
  },
};

export default function Section({ id, children, variant = "ivory" }) {
  return (
    <Box
      component="section"
      id={id}
      sx={{
        py: { xs: 8, md: 13 },
        position: "relative",
        overflow: "hidden",
        scrollMarginTop: "76px",
        ...VARIANTS[variant],
      }}
    >
      <Container maxWidth="lg" sx={{ position: "relative", px: { xs: 2.5, md: 3 } }}>
        {children}
      </Container>
    </Box>
  );
}
