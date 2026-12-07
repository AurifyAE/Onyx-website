import React, { useEffect, useRef } from "react";
import { Box, Typography } from "@mui/material";
import Section from "./Section";
import SectionHeader from "./SectionHeader";
import { COLORS, hairline } from "./tokens";

const WIDGET_SRC = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-overview.js";

const CHARTS = [
  { name: "Gold (XAU/USD)", symbol: "OANDA:XAUUSD", line: "#D4AF62", fill: "rgba(212,175,98,0.28)" },
  { name: "Silver (XAG/USD)", symbol: "OANDA:XAGUSD", line: "#C9CCD1", fill: "rgba(201,204,209,0.22)" },
];

// TradingView's free "Symbol Overview" widget: live price plus history chart.
function PriceChart({ name, symbol, line, fill }) {
  const hostRef = useRef(null);

  useEffect(() => {
    // a fresh wrapper per mount, so a re-run never leaves two widgets behind
    const wrapper = document.createElement("div");
    wrapper.className = "tradingview-widget-container";
    wrapper.style.height = "100%";

    const target = document.createElement("div");
    target.className = "tradingview-widget-container__widget";
    target.style.height = "100%";

    const script = document.createElement("script");
    script.src = WIDGET_SRC;
    script.async = true;
    script.textContent = JSON.stringify({
      symbols: [[name, `${symbol}|1M`]],
      autosize: true,
      width: "100%",
      height: "100%",
      locale: "en",
      colorTheme: "dark",
      isTransparent: true,
      chartType: "area",
      lineColor: line,
      topColor: fill,
      bottomColor: "rgba(0,0,0,0)",
      lineWidth: 2,
      showVolume: false,
      scalePosition: "right",
      changeMode: "price-and-percent",
      // coarse points, so each whole range fits on a phone screen
      dateRanges: ["1d|15", "1m|240", "3m|1D", "12m|1W", "60m|1M"],
    });

    wrapper.append(target, script);
    hostRef.current.append(wrapper);
    return () => wrapper.remove();
  }, [name, symbol, line, fill]);

  return (
    <Box sx={{ border: hairline(0.22), bgcolor: COLORS.onyxSoft, p: { xs: 1, md: 2 } }}>
      <Box ref={hostRef} sx={{ height: { xs: 380, md: 420 } }} />
    </Box>
  );
}

export default function MarketSection() {
  return (
    <Section id="market" variant="onyx">
      <SectionHeader
        dark
        center
        eyebrow="Market"
        title="Gold & silver"
        accent="price charts."
        description="Follow the international spot market. Contact our desk for dealing rates."
      />

      <Box
        sx={{
          mt: 6,
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0,1fr))" },
          gap: 2.5,
        }}
      >
        {CHARTS.map((chart) => (
          <PriceChart key={chart.symbol} {...chart} />
        ))}
      </Box>

      <Typography sx={{ mt: 2.5, textAlign: "center", fontSize: 12, color: "rgba(250,246,239,0.5)", lineHeight: 1.7 }}>
        Indicative prices, not a quotation. Charts by{" "}
        <Box
          component="a"
          href="https://www.tradingview.com/"
          target="_blank"
          rel="noopener noreferrer"
          sx={{ color: COLORS.gold }}
        >
          TradingView
        </Box>
        .
      </Typography>
    </Section>
  );
}
