import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { Baskervville_SC } from "next/font/google";
import { Anton } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const baskerVille = Baskervville_SC({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-basker-ville",
});
type Props = {};

const Banner = (props: Props) => {
  return (
    <Stack
      direction="column"
      className={`${baskerVille.variable} ${anton.variable}`}
      sx={{
        flexGrow: 1,
        height: "calc(100vh - 5rem)", // <-- your header height (adjust)
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
        width: "100%",
        overflow: "hidden",
        pt: "7rem",
      }}
    >
      {/* COMING */}
      <Typography
        sx={{
          fontSize: "17rem",
          letterSpacing: "5.5rem",
          fontFamily: "var(--font-basker-ville)",
          lineHeight: 1,
          opacity: 0.9,
          textAlign: "center",
        }}
      >
        COMING
      </Typography>

      {/* SOON */}
      <Typography
        sx={{
          fontSize: "3rem",
          fontWeight: "800",
          letterSpacing: "4rem",
          fontFamily: "var(--font-basker-ville)",
          lineHeight: 1,
          opacity: 0.9,
          textAlign: "center",
        }}
      >
        SOON
      </Typography>
    </Stack>
  );
};

export default Banner;
