import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { COLORS, ghostButton, goldButton, goldText, scrollToId } from "./tokens";

export default function WebsiteHero() {
  return (
    <Box
      id="home"
      component="section"
      sx={{
        position: "relative",
        height: "100svh",
        minHeight: { xs: 640, md: 660 },
        maxHeight: { md: 1000 },
        bgcolor: COLORS.onyx,
        overflow: "hidden",
      }}
    >
      {/* image: top half on phones, full bleed on desktop */}
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: { xs: "54%", md: "100%" },
        }}
      >
        <Box
          component="img"
          src="/images/gold/hero-bars.webp"
          alt="Stacked bars of fine gold"
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: { xs: "80% 60%", md: "center" },
            display: "block",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: {
              xs: `linear-gradient(180deg, rgba(14,10,9,0.55) 0%, rgba(14,10,9,0) 30%, rgba(14,10,9,0) 65%, ${COLORS.onyx} 100%)`,
              md: "linear-gradient(90deg, rgba(14,10,9,0.92) 0%, rgba(14,10,9,0.7) 30%, rgba(14,10,9,0) 60%), linear-gradient(180deg, rgba(14,10,9,0.55) 0%, rgba(14,10,9,0) 24%)",
            },
          }}
        />
      </Box>

      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          height: "100%",
          display: "flex",
          alignItems: { xs: "flex-end", md: "center" },
          px: { xs: 2.5, md: 3 },
          pb: { xs: 6, md: 0 },
        }}
      >
        <Box sx={{ maxWidth: 620 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: { xs: 2, md: 3 } }}>
            <Box sx={{ width: 34, height: "1px", bgcolor: COLORS.gold, flexShrink: 0 }} />
            <Typography
              sx={{
                color: COLORS.gold,
                fontSize: { xs: 10, md: 11.5 },
                fontWeight: 600,
                letterSpacing: "0.3em",
                textTransform: "uppercase",
                lineHeight: 1.6,
              }}
            >
              Onyx Bullion Jewellery Trading LLC
            </Typography>
          </Box>

          <Typography
            variant="h1"
            sx={{
              color: COLORS.ivory,
              fontSize: { xs: 44, sm: 58, md: 72, lg: 86 },
              fontWeight: 500,
              lineHeight: 1,
              mb: { xs: 2, md: 3 },
            }}
          >
            Refined Gold.
            <Box
              component="span"
              sx={{ ...goldText, display: "block", lineHeight: 1.12, pb: "0.14em", mb: "-0.14em" }}
            >
              Defined Luxury.
            </Box>
          </Typography>

          <Typography
            sx={{
              color: "rgba(250,246,239,0.78)",
              fontSize: { xs: 14.5, md: 17 },
              lineHeight: 1.85,
              maxWidth: 480,
              mb: { xs: 3, md: 4.5 },
            }}
          >
            Trusted bullion and precious metals trading from Dubai, built on purity, transparency,
            and global-grade execution.
          </Typography>

          <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1.5 }}>
            <Button onClick={() => scrollToId("services")} sx={goldButton}>
              Explore Services
            </Button>
            <Button onClick={() => scrollToId("about")} sx={ghostButton}>
              View License
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
