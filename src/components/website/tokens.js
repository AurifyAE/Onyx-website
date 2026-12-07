// Shared look for the website: onyx black, fine gold and the ONYX maroon.
export const COLORS = {
  onyx: "#0E0A09",
  onyxSoft: "#18110F",
  wine: "#2E1215",
  maroon: "#803639",
  gold: "#C9A35B",
  goldLight: "#EBD49A",
  goldDeep: "#8A6527",
  ivory: "#FAF6EF",
  cream: "#F8E1C5",
  ink: "#2A1517",
};

export const SERIF = '"Cormorant Garamond", "Playfair Display", Georgia, serif';

export const hairline = (alpha = 0.22) => `1px solid rgba(201,163,91,${alpha})`;

export const goldText = {
  fontStyle: "italic",
  background: "linear-gradient(100deg, #C59B4E 0%, #F4E1AC 48%, #C9A055 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  // keeps the italic overhang inside the clipped gradient
  paddingRight: "0.08em",
};

const buttonBase = {
  borderRadius: "2px",
  px: { xs: 3, md: 4 },
  py: 1.5,
  fontSize: 12,
  fontWeight: 600,
  letterSpacing: "0.18em",
  textTransform: "uppercase",
};

export const goldButton = {
  ...buttonBase,
  color: COLORS.onyx,
  background: "linear-gradient(100deg, #C29A50 0%, #EFD99F 50%, #C29A50 100%)",
  "&:hover": {
    filter: "brightness(1.08)",
  },
};

export const ghostButton = {
  ...buttonBase,
  color: COLORS.goldLight,
  border: "1px solid rgba(235,212,154,0.45)",
  "&:hover": {
    borderColor: COLORS.goldLight,
    backgroundColor: "rgba(235,212,154,0.08)",
  },
};

export const scrollToId = (id) => {
  const el = document.getElementById(id);
  if (!el) return;
  window.scrollTo({
    top: el.getBoundingClientRect().top + window.scrollY - 76,
    behavior: "smooth",
  });
};
