import React from "react";
import { Box, Typography } from "@mui/material";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { COLORS, SERIF } from "./tokens";

const DETAILS = [
  { label: "Company", value: "ONYX BULLION JEWELLERY TRADING LLC" },
  { label: "License No", value: "1593385" },
  { label: "Location", value: "Dubai, UAE" },
  { label: "Legal Type", value: "Limited Liability Company - Single Owner (L.L.C - SO)" },
];

const ACTIVITIES = [
  "Gold & Silver Trading",
  "Diamonds & Precious Stones",
  "Raw Gold & Precious Metals",
];

const smallLabel = {
  fontSize: 10.5,
  fontWeight: 600,
  letterSpacing: "0.22em",
  textTransform: "uppercase",
  color: COLORS.goldDeep,
};

const rule = "1px solid rgba(128,54,57,0.14)";

export default function WhoWeAre() {
  return (
    <Section id="about">
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0,5fr) minmax(0,6fr)" },
          gap: { xs: 7, md: 11 },
          alignItems: "center",
        }}
      >
        <Box
          sx={{
            position: "relative",
            width: "100%",
            maxWidth: { xs: 460, md: "none" },
            mx: "auto",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              transform: "translate(-14px, -14px)",
              border: "1px solid rgba(201,163,91,0.7)",
            }}
          />
          <Box
            component="img"
            src="/images/gold/about-coins.webp"
            alt="Stacks of fine gold coins"
            loading="lazy"
            sx={{
              position: "relative",
              display: "block",
              width: "100%",
              aspectRatio: "4 / 5",
              objectFit: "cover",
              bgcolor: COLORS.onyx,
            }}
          />
        </Box>

        <Box>
          <SectionHeader
            eyebrow="About Company"
            title="Verified, licensed,"
            accent="and trusted"
            suffix="in Dubai."
            description="ONYX BULLION JEWELLERY TRADING LLC operates under a verified Dubai commercial license with a clear focus on precious metals and gemstones."
          />

          <Box component="dl" sx={{ mt: 5, borderTop: rule }}>
            {DETAILS.map((item) => (
              <Box
                key={item.label}
                sx={{
                  display: "grid",
                  gridTemplateColumns: { xs: "1fr", sm: "170px 1fr" },
                  gap: { xs: 0.75, sm: 2 },
                  alignItems: "baseline",
                  py: 2,
                  borderBottom: rule,
                }}
              >
                <Typography component="dt" sx={smallLabel}>
                  {item.label}
                </Typography>
                <Typography
                  component="dd"
                  sx={{ color: COLORS.ink, fontSize: 15, fontWeight: 500, lineHeight: 1.6 }}
                >
                  {item.value}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box sx={{ mt: 4.5 }}>
            <Typography sx={{ ...smallLabel, mb: 2 }}>Licensed activities</Typography>
            {ACTIVITIES.map((activity) => (
              <Box key={activity} sx={{ display: "flex", alignItems: "center", gap: 2, py: 0.9 }}>
                <Box
                  sx={{ width: 7, height: 7, transform: "rotate(45deg)", bgcolor: COLORS.gold, flexShrink: 0 }}
                />
                <Typography
                  sx={{ fontFamily: SERIF, fontSize: 23, color: COLORS.ink, lineHeight: 1.25 }}
                >
                  {activity}
                </Typography>
              </Box>
            ))}
          </Box>

          <Box
            sx={{
              display: "inline-block",
              mt: 4,
              px: 2.5,
              py: 1.4,
              bgcolor: COLORS.maroon,
              color: COLORS.cream,
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
            }}
          >
            Verified & Licensed in Dubai
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
