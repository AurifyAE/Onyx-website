import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { COLORS, hairline, scrollToId } from "./tokens";

const NAVIGATE = [
  { label: "Home", id: "home" },
  { label: "Market", id: "market" },
  { label: "Showcase", id: "showcase" },
  { label: "Services", id: "services" },
  { label: "Contact", id: "contact" },
];

const heading = {
  color: COLORS.gold,
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: "0.24em",
  textTransform: "uppercase",
  mb: 2.25,
};

const body = { color: "rgba(250,246,239,0.72)", fontSize: 13.5, lineHeight: 1.9 };

const link = {
  color: COLORS.ivory,
  textDecoration: "none",
  "&:hover": { color: COLORS.goldLight },
};

const WebsiteFooter = () => (
  <Box
    component="footer"
    id="contact"
    sx={{
      bgcolor: COLORS.onyx,
      pt: { xs: 7, md: 10 },
      pb: { xs: 3.5, md: 4.5 },
      borderTop: hairline(0.4),
    }}
  >
    <Container maxWidth="lg" sx={{ px: { xs: 2.5, md: 3 } }}>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "minmax(0,5fr) minmax(0,2fr) minmax(0,4fr)" },
          gap: { xs: 5, md: 7 },
        }}
      >
        <Box>
          <Box
            component="img"
            src="/images/logo-white.svg"
            alt="Onyx Gold"
            sx={{ display: "block", width: 200, height: "auto", mb: 3 }}
          />
          <Typography sx={{ ...body, maxWidth: 430 }}>
            A premium precious metals experience built for clarity — transparent execution, careful
            handling, and service that respects privacy.
          </Typography>
          <Box sx={{ mt: 2.5, p: 2.25, border: hairline(0.25) }}>
            <Typography sx={{ ...body, fontSize: 12.5 }}>
              License No: 1593385
              <br />
              Company: ONYX BULLION JEWELLERY TRADING LLC
              <br />
              Category: Department of Economy & Development
              <br />
              Legal Type: L.L.C - Single Owner
            </Typography>
          </Box>
        </Box>

        <Box>
          <Typography sx={heading}>Navigate</Typography>
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 0.25 }}>
            {NAVIGATE.map((item) => (
              <Button
                key={item.id}
                onClick={() => scrollToId(item.id)}
                sx={{
                  px: 0,
                  py: 0.6,
                  minWidth: 0,
                  fontSize: 13.5,
                  fontWeight: 400,
                  color: "rgba(250,246,239,0.72)",
                  "&:hover": { color: COLORS.goldLight, bgcolor: "transparent" },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>
        </Box>

        <Box>
          <Typography sx={heading}>Contact</Typography>
          <Typography sx={{ ...body, mb: 1.5 }}>
            Office 103, 1st Floor, Aldallal Building
            <br />
            30B Street, Al Daghaya – Al Sabkha, Dubai
            <br />
            P.O Box: 113-6621
          </Typography>
          <Typography sx={{ ...body, overflowWrap: "anywhere" }}>
            Email:{" "}
            <Box component="a" href="mailto:prolinkdxb@gmail.com" sx={link}>
              PROLINKDXB@GMAIL.COM
            </Box>
          </Typography>
          <Typography sx={body}>
            Phone:{" "}
            <Box component="a" href="tel:043266577" sx={link}>
              04 326 6577
            </Box>
          </Typography>
          <Typography sx={body}>
            Mobile:{" "}
            <Box component="a" href="tel:+971554539941" sx={link}>
              +971 55 453 9941
            </Box>
          </Typography>
        </Box>
      </Box>

      <Box
        sx={{
          mt: { xs: 5, md: 7 },
          pt: 3,
          borderTop: hairline(0.18),
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 1.2,
          justifyContent: "space-between",
        }}
      >
        <Typography sx={{ color: "rgba(250,246,239,0.5)", fontSize: 12 }}>
          © {new Date().getFullYear()} Onyx Gold. All rights reserved.
        </Typography>
        <Typography sx={{ color: "rgba(250,246,239,0.5)", fontSize: 12 }}>
          Powered by{" "}
          <Box component="span" sx={{ color: COLORS.goldLight, fontWeight: 600 }}>
            Aurify
          </Box>
        </Typography>
      </Box>
    </Container>
  </Box>
);

export default WebsiteFooter;
