"use client";

import React from "react";
import IconButton from "@/components/button/IconButton";
import { Box, Stack, Typography } from "@mui/material";
import { PiArrowUpRightFill } from "react-icons/pi";
import { Anton } from "next/font/google";
import { FiInstagram } from "react-icons/fi";
import { BsWhatsapp } from "react-icons/bs";
import { INSTA_HANDLE, WHATSAPP_HANDLE } from "@/utils/constants";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

const Promotions = () => {
  return (
    <Stack
      className={anton.variable}
      direction={"row"}
      justifyContent={"space-between"}
      alignItems={"flex-end"}
      sx={{
        p: "2rem",
      }}
    >
      <Stack direction={"row"} gap={"1rem"}>
        <Box>
          <IconButton
            styles={{
              isBackground: false,
            }}
            icon={
              <FiInstagram style={{ fontSize: "1.5rem", fontWeight: 500 }} />
            }
            // label={"FOLLOW US"}
            onClick={() => window.open(INSTA_HANDLE, "_blank")}
          />
        </Box>

        <Box>
          <IconButton
            styles={{
              isBackground: false,
            }}
            icon={
              <BsWhatsapp style={{ fontSize: "1.5rem", fontWeight: 500 }} />
            }
            // label={"WHATSAPP"}
            onClick={() => {
              window.open(WHATSAPP_HANDLE, "_blank");
            }}
          />
        </Box>
      </Stack>

      <Stack
        direction={"column"}
        alignItems={"flex-end"}
        spacing={1}
        gap={"1rem"}
      >
        <Typography
          sx={{
            fontSize: "1.3rem",
            fontFamily: "var(--font-anton)",
            opacity: 0.9,
            textAlign: "right",
            maxWidth: "20rem",
            lineHeight: 1.3,
          }}
        >
          Get early access to limited drops and exclusive discounts.
        </Typography>

        <IconButton
          icon={
            <PiArrowUpRightFill
              style={{ color: "#d7d7d7", fontSize: "1.6rem" }}
            />
          }
          label={"SUBSCRIBE NOW"}
        />
      </Stack>
    </Stack>
  );
};

export default Promotions;
