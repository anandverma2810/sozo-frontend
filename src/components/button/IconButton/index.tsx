import { Box, Stack, Typography } from "@mui/material";
import React, { ReactNode } from "react";
import { Anton } from "next/font/google";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
});

type IconButtonStyles = {
  placement?: "left" | "right";
  isBackground?: boolean;
};

type Props = {
  icon: ReactNode;
  label?: string;
  styles?: IconButtonStyles;
  onClick?: React.MouseEventHandler<HTMLDivElement>;
};

const IconButton = ({ icon, label, styles = {}, onClick }: Props) => {
  const { placement = "right", isBackground = true } = styles;
  const rightPlaced = placement === "right";

  return (
    <Stack
      direction={"row"}
      alignItems={"center"}
      justifyContent={"center"}
      gap={"0.5rem"}
      className={anton.variable}
      sx={{
        cursor: "pointer",
        transition: "0.25s ease",

        "&:hover .circle": {
          ...(isBackground && { background: "#000000ee" }),
          transform: "scale(1.05)",
        },

        "&:hover .label": {
          opacity: 1,
        },
      }}
      onClick={onClick}
    >
      {!rightPlaced && (
        <Typography
          className="label"
          sx={{
            fontSize: "1.2rem",
            fontFamily: "var(--font-anton)",
            opacity: 0.9,
            transition: "0.25s ease",
          }}
        >
          {label}
        </Typography>
      )}
      <Box
        className="circle"
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          ...(isBackground && {
            width: "3rem",
            height: "3rem",
            borderRadius: "50%",
            transition: "0.25s ease",
            background: "#000000cc",
          }),
        }}
      >
        {icon}
      </Box>

      {rightPlaced && (
        <Typography
          className="label"
          sx={{
            fontSize: "1.2rem",
            fontFamily: "var(--font-anton)",
            opacity: 0.9,
            transition: "0.25s ease",
          }}
        >
          {label}
        </Typography>
      )}
    </Stack>
  );
};

export default IconButton;
