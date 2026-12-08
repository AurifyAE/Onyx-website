import React from "react";
import { Box, Button, Container } from "@mui/material";
import SectionHeader from "./SectionHeader";
import { COLORS, ghostButton, goldButton } from "./tokens";
import { EMAIL, PHONES } from "./contact";

export default function CTASection() {
  return (
    <Box
      component="section"
      id="enquire"
      sx={{
        position: "relative",
        py: { xs: 10, md: 15 },
        bgcolor: COLORS.onyx,
        backgroundImage:
          "radial-gradient(ellipse 75% 90% at 50% 50%, rgba(14,10,9,0.94) 0%, rgba(14,10,9,0.78) 55%, rgba(14,10,9,0.5) 100%), url('/images/gold/service-wholesale.webp')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Container maxWidth="lg">
        <SectionHeader
          dark
          center
          eyebrow="Enquiries"
          title="Speak with our"
          accent="trading desk."
          description="Tell us what you are looking to buy or supply, and ask for current availability and pricing."
        />
        <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1.5, mt: 5 }}>
          <Button href={PHONES.sales.href} sx={goldButton}>
            Call {PHONES.sales.number}
          </Button>
          <Button href={`mailto:${EMAIL}`} sx={ghostButton}>
            Email Us
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
