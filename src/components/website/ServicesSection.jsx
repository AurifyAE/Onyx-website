import React from "react";
import { Box, Typography } from "@mui/material";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { COLORS, SERIF } from "./tokens";

const SERVICES = [
  {
    title: "Gold & Silver Trading",
    body: "High-purity bullion trading with trusted sourcing and transparent pricing.",
    image: "/images/gold/service-bullion.webp",
  },
  {
    title: "Diamonds & Precious Stones",
    body: "Certified stones sourced and traded with international quality standards.",
    image: "/images/gold/service-diamonds.webp",
  },
  {
    title: "Raw Gold & Precious Metals",
    body: "Bulk trading and supply of raw gold and refined precious materials.",
    image: "/images/gold/service-raw.webp",
  },
  {
    title: "Wholesale Supply",
    body: "Reliable supply chain for businesses, retailers, and global partners.",
    image: "/images/gold/service-wholesale.webp",
  },
];

const TAGS = ["Transparent Pricing", "Licensed Operations", "Premium Support"];

export default function ServicesSection() {
  return (
    <Section id="services">
      <SectionHeader
        center
        eyebrow="What We Offer"
        title="Premium bullion and"
        accent="trading services."
        description="Designed for investors, retailers, and institutional clients seeking trust, precision, and high-touch service."
      />

      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: { xs: 1.5, md: 4 }, mt: 3.5 }}>
        {TAGS.map((tag) => (
          <Box key={tag} sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <Box sx={{ width: 6, height: 6, transform: "rotate(45deg)", bgcolor: COLORS.gold }} />
            <Typography
              sx={{
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "rgba(42,21,23,0.7)",
              }}
            >
              {tag}
            </Typography>
          </Box>
        ))}
      </Box>

      <Box
        sx={{
          mt: 7,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, minmax(0,1fr))", lg: "repeat(4, minmax(0,1fr))" },
          gap: 2.5,
        }}
      >
        {SERVICES.map((service, i) => (
          <Box key={service.title} sx={{ display: "flex" }}>
            <Box
              component="article"
              sx={{
                width: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: "#FFFFFF",
                border: "1px solid rgba(128,54,57,0.1)",
              }}
            >
              <Box sx={{ aspectRatio: "4 / 3", overflow: "hidden", bgcolor: COLORS.onyx }}>
                <Box
                  component="img"
                  src={service.image}
                  alt=""
                  loading="lazy"
                  sx={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
              </Box>
              <Box sx={{ p: 3, borderTop: `2px solid ${COLORS.gold}`, flex: 1 }}>
                <Typography sx={{ fontFamily: SERIF, fontSize: 15, color: COLORS.goldDeep, mb: 1.5 }}>
                  0{i + 1}
                </Typography>
                <Typography
                  variant="h3"
                  sx={{ fontSize: 28, fontWeight: 600, lineHeight: 1.12, color: COLORS.ink, mb: 1.75 }}
                >
                  {service.title}
                </Typography>
                <Typography sx={{ fontSize: 14, lineHeight: 1.85, color: "rgba(42,21,23,0.68)" }}>
                  {service.body}
                </Typography>
              </Box>
            </Box>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
