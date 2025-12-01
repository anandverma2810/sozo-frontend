import { Box, Stack } from "@mui/material";
import Banner from "@/components/banner";
import Promotions from "@/components/promotions";

export default function Home() {
  return (
    <Stack
      direction={"column"}
      sx={{
        height: "100vh",
        position:"relative"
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

      <Banner />
      <Promotions />
    </Stack>
  );
}
