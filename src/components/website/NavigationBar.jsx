import React, { useEffect, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate } from "react-router-dom";
import { COLORS, goldButton, hairline, scrollToId } from "./tokens";

const NAV_ITEMS = [
  { label: "Home", id: "home" },
  { label: "Market", id: "market" },
  { label: "About", id: "about" },
  { label: "Showcase", id: "showcase" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

const NavigationBar = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogoClick = () => {
    window.location.pathname === "/" ? scrollToId("home") : navigate("/");
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: scrolled ? "rgba(14,10,9,0.92)" : "transparent",
        backgroundImage: "none",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? hairline(0.28) : "1px solid transparent",
        transition: "background-color 250ms ease, border-color 250ms ease",
      }}
    >
      <Toolbar
        sx={{
          maxWidth: 1400,
          width: "100%",
          mx: "auto",
          px: { xs: 2.5, md: 3 },
          minHeight: { xs: 68, md: 80 },
        }}
      >
        <Box
          component="img"
          src="/images/logo-white.svg"
          alt="ONYX Bullion Jewellery Trading L.L.C"
          onClick={handleLogoClick}
          sx={{ height: { xs: 42, md: 52 }, width: "auto", cursor: "pointer", flexShrink: 0 }}
        />

        <Box sx={{ flex: 1 }} />

        <Box sx={{ display: { xs: "none", lg: "flex" }, gap: 1, alignItems: "center" }}>
          {NAV_ITEMS.map((item) => (
            <Button
              key={item.id}
              onClick={() => scrollToId(item.id)}
              sx={{
                color: "rgba(250,246,239,0.82)",
                borderRadius: 0,
                px: 1.5,
                fontSize: 12,
                fontWeight: 500,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                "&:hover": { color: COLORS.goldLight, bgcolor: "transparent" },
              }}
            >
              {item.label}
            </Button>
          ))}
          <Button onClick={() => scrollToId("enquire")} sx={{ ...goldButton, ml: 2, px: 2.75, py: 1.1 }}>
            Enquire Now
          </Button>
        </Box>

        <IconButton
          onClick={() => setMobileOpen(true)}
          sx={{ display: { xs: "inline-flex", lg: "none" }, color: COLORS.goldLight }}
          aria-label="Open menu"
        >
          <MenuIcon />
        </IconButton>
      </Toolbar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        slotProps={{
          paper: { sx: { width: 300, bgcolor: COLORS.onyx, borderLeft: hairline(0.3) } },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", px: 2, py: 1.5 }}>
          <IconButton
            onClick={() => setMobileOpen(false)}
            sx={{ color: COLORS.goldLight }}
            aria-label="Close menu"
          >
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ borderColor: "rgba(201,163,91,0.25)" }} />
        <List sx={{ px: 1 }}>
          {NAV_ITEMS.map((item) => (
            <ListItemButton
              key={item.id}
              onClick={() => {
                setMobileOpen(false);
                scrollToId(item.id);
              }}
              sx={{ my: 0.5, "&:hover": { bgcolor: "rgba(201,163,91,0.1)" } }}
            >
              <ListItemText
                primary={item.label}
                slotProps={{
                  primary: {
                    sx: {
                      fontSize: 13,
                      letterSpacing: "0.18em",
                      textTransform: "uppercase",
                      color: COLORS.ivory,
                    },
                  },
                }}
              />
            </ListItemButton>
          ))}
        </List>
        <Box sx={{ mt: "auto", p: 2 }}>
          <Button
            fullWidth
            onClick={() => {
              setMobileOpen(false);
              scrollToId("about");
            }}
            sx={goldButton}
          >
            View license
          </Button>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default NavigationBar;
