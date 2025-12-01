"use client";

import { Box } from "@mui/material";
import React, { ReactNode, useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";

type Props = {
  children: ReactNode;
};

const MovableObject = ({ children }: Props) => {
  const x = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 30, damping: 20 }); // softer spring for subtle movement
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseMove = (e: MouseEvent) => {
    const centerX = window.innerWidth / 2;

    // Reverse direction: move opposite to cursor
    const offsetX = (centerX - e.clientX) * 0.02; // very subtle movement

    x.set(offsetX);

    // Clear previous timeout
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    // Reset to original after 0.5s of no movement
    timeoutRef.current = setTimeout(() => {
      x.set(0);
    }, 500);
  };

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <Box
      sx={{
        width: "100vw",
        height: "100vh",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <motion.div
        style={{
          pointerEvents: "none",
          position: "absolute",
          top: "8rem",
          left: "28rem",
          zIndex: 2,
          x: springX,
        }}
      >
        {children}
      </motion.div>
    </Box>
  );
};

export default MovableObject;
