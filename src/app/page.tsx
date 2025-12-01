import { Box, Stack } from "@mui/material";
import Banner from "@/components/banner";
import Promotions from "@/components/promotions";
import Image from "next/image";
import MovableObject from "@/components/movableObject";

export default function Home() {
  return (
    <Stack
      direction={"column"}
      sx={{
        height: "100vh",
        position: "relative",
      }}
    >
      {/* Circle */}
      <Box
        sx={{
          position: "absolute",
          width: "38rem",
          height: "38rem",
          borderRadius: "50%",
          border: "0.05rem solid black",
          opacity: 0.15,
          zIndex: -1,
          top: "55%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />

      {/* Moving Image */}
      <Box
        sx={{
          position: "absolute",
          zIndex: 2,
          pl: "0rem",
          pt: "0rem",
           pointerEvents: "none", 
        }}
      >
        <MovableObject>
          <Image alt="stand" src="/stand01.png" width={550} height={550} />
        </MovableObject>
      </Box>
      <Banner />
      <Promotions />
    </Stack>
  );
}
