import React, { useRef, useState } from "react";
import { Box, Button, IconButton, Typography } from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y } from "swiper/modules";
import "swiper/css";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { COLORS, SERIF, hairline } from "./tokens";
import { EMAIL } from "./contact";

// Specs below are the ones visible on each product photo.
const PRODUCTS = [
  { name: "Cast Gold Bars", detail: "999.9 fine · 1000 g", type: "Bars", image: "/images/products/gold bars.webp" },
  { name: "1 Kilo Gold Bar", detail: "995.0 fine · 1 kg", type: "Bars", image: "/images/products/kilo-bar.webp" },
  { name: "10 Tola Gold Bar", detail: "999.0 fine · 10 tolas", type: "Bars", image: "/images/products/tt-bar.webp" },
  { name: "PAMP Minted Bar", detail: "Lady Fortuna design", type: "Bars", image: "/images/products/pamp-bar.webp" },
  { name: "Gold Coins", detail: "Struck gold pieces", type: "Coins", image: "/images/products/gold-coins.webp" },
  { name: "Bangles", detail: "Gold with stone detail", type: "Jewellery", image: "/images/products/bangles.webp" },
  { name: "Chains & Pendants", detail: "Polished gold", type: "Jewellery", image: "/images/products/chains.webp" },
  { name: "Rings", detail: "Gold with stone setting", type: "Jewellery", image: "/images/products/rings.webp" },
];

const FILTERS = ["All", "Bars", "Coins", "Jewellery"];

const enquiryLink = (name) =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(`Enquiry: ${name}`)}`;

const arrowStyle = {
  color: COLORS.goldLight,
  border: hairline(0.35),
  width: 46,
  height: 46,
  "&:hover": { bgcolor: "rgba(201,163,91,0.14)" },
  "&.Mui-disabled": { color: "rgba(235,212,154,0.25)", borderColor: "rgba(201,163,91,0.14)" },
};

export default function ProductListing() {
  const swiperRef = useRef(null);
  const [filter, setFilter] = useState("All");
  const [edges, setEdges] = useState({ start: true, end: false });

  const items = filter === "All" ? PRODUCTS : PRODUCTS.filter((p) => p.type === filter);
  const syncEdges = (swiper) => setEdges({ start: swiper.isBeginning, end: swiper.isEnd });

  return (
    <Section id="showcase" variant="onyx">
      <SectionHeader
        dark
        center
        eyebrow="Showcase"
        title="Gold bullion &"
        accent="fine jewellery."
        description="Bars, coins and gold jewellery. Contact us for current availability and pricing."
      />

      <Box sx={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 1, mt: 5, mb: 5 }}>
        {FILTERS.map((name) => (
          <Button
            key={name}
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
            sx={{
              borderRadius: "2px",
              px: 2.75,
              py: 1,
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              border: filter === name ? `1px solid ${COLORS.gold}` : hairline(0.2),
              color: filter === name ? COLORS.onyx : "rgba(250,246,239,0.7)",
              bgcolor: filter === name ? COLORS.gold : "transparent",
              "&:hover": {
                bgcolor: filter === name ? COLORS.goldLight : "rgba(201,163,91,0.1)",
              },
            }}
          >
            {name}
          </Button>
        ))}
      </Box>

      <Swiper
        // remount per filter so the slider starts from the first card again
        key={filter}
        modules={[A11y]}
        slidesPerView={1.18}
        spaceBetween={16}
        breakpoints={{
          600: { slidesPerView: 2, spaceBetween: 18 },
          900: { slidesPerView: 3, spaceBetween: 20 },
          1200: { slidesPerView: 4, spaceBetween: 22 },
        }}
        centerInsufficientSlides
        watchOverflow
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          syncEdges(swiper);
        }}
        onSlideChange={syncEdges}
        onBreakpoint={syncEdges}
        onResize={syncEdges}
        onReachEnd={syncEdges}
        onFromEdge={syncEdges}
      >
        {items.map((product) => (
          <SwiperSlide key={product.name} style={{ height: "auto" }}>
            <Box
              sx={{
                height: "100%",
                border: hairline(0.2),
                bgcolor: COLORS.onyxSoft,
                display: "flex",
                flexDirection: "column",
                "&:hover": { borderColor: "rgba(201,163,91,0.7)" },
              }}
            >
              <Box
                sx={{
                  height: 280,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background:
                    "radial-gradient(circle at 50% 52%, rgba(235,212,154,0.2) 0%, rgba(235,212,154,0.05) 42%, transparent 70%)",
                }}
              >
                <Box
                  component="img"
                  src={product.image}
                  alt={product.name}
                  sx={{
                    maxWidth: 220,
                    width: "78%",
                    height: 220,
                    objectFit: "contain",
                    filter: "drop-shadow(0 18px 22px rgba(0,0,0,0.55))",
                  }}
                />
              </Box>
              <Box sx={{ px: 3, pt: 2.5, pb: 3, borderTop: hairline(0.16), textAlign: "center", flex: 1 }}>
                <Typography sx={{ fontFamily: SERIF, fontSize: 26, color: COLORS.ivory, lineHeight: 1.2 }}>
                  {product.name}
                </Typography>
                <Typography
                  sx={{
                    mt: 1,
                    fontSize: 11,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "rgba(235,212,154,0.65)",
                    lineHeight: 1.6,
                  }}
                >
                  {product.detail}
                </Typography>
                <Box
                  component="a"
                  href={enquiryLink(product.name)}
                  sx={{
                    display: "inline-block",
                    mt: 2.5,
                    pb: 0.75,
                    fontSize: 11,
                    fontWeight: 600,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    textDecoration: "none",
                    color: COLORS.gold,
                    borderBottom: `1px solid ${COLORS.gold}`,
                    "&:hover": { color: COLORS.goldLight, borderColor: COLORS.goldLight },
                  }}
                >
                  Enquire
                </Box>
              </Box>
            </Box>
          </SwiperSlide>
        ))}
      </Swiper>

      {edges.start && edges.end ? null : (
        <Box sx={{ display: "flex", justifyContent: "center", gap: 1.5, mt: 4 }}>
          <IconButton
            aria-label="Previous products"
            disabled={edges.start}
            onClick={() => swiperRef.current?.slidePrev()}
            sx={arrowStyle}
          >
            <ArrowBackIcon sx={{ fontSize: 18 }} />
          </IconButton>
          <IconButton
            aria-label="Next products"
            disabled={edges.end}
            onClick={() => swiperRef.current?.slideNext()}
            sx={arrowStyle}
          >
            <ArrowForwardIcon sx={{ fontSize: 18 }} />
          </IconButton>
        </Box>
      )}
    </Section>
  );
}
