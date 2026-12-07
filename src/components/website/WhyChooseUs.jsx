import React from "react";
import { Box, Typography } from "@mui/material";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { SERIF, goldText, hairline } from "./tokens";

const TRUST_ITEMS = [
  { label: "Dubai Economy License", value: "1593385" },
  { label: "Share Ownership", value: "100% Shareholder" },
  { label: "Operational Credibility", value: "Verified & Licensed" },
];

export default function WhyChooseUs() {
  return (
    <Section id="trust" variant="wine">
      <SectionHeader
        dark
        center
        eyebrow="Trust & Credibility"
        title="Authenticity you can"
        accent="verify instantly."
        description="License-backed operations, transparent ownership, and clear documentation built for confident high-value transactions."
      />

      <Box
        sx={{
          mt: 7,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, minmax(0,1fr))" },
          borderTop: hairline(0.35),
          borderBottom: hairline(0.35),
        }}
      >
        {TRUST_ITEMS.map((item, i) => (
          <Box
            key={item.label}
            sx={{
              textAlign: "center",
              py: { xs: 4, md: 6 },
              px: 2,
              borderLeft: { md: i === 0 ? "none" : hairline(0.25) },
              borderTop: { xs: i === 0 ? "none" : hairline(0.25), md: "none" },
            }}
          >
            <Typography
              sx={{
                ...goldText,
                fontStyle: "normal",
                fontFamily: SERIF,
                fontSize: { xs: 38, lg: 46 },
                fontWeight: 500,
                lineHeight: 1.2,
              }}
            >
              {item.value}
            </Typography>
            <Typography
              sx={{
                mt: 1.5,
                fontSize: 11,
                letterSpacing: "0.24em",
                textTransform: "uppercase",
                color: "rgba(250,246,239,0.66)",
              }}
            >
              {item.label}
            </Typography>
          </Box>
        ))}
      </Box>
    </Section>
  );
}
