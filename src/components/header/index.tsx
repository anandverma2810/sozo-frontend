import React from "react";
import { Box, Stack, Typography } from "@mui/material";
import { PiBagLight as CartIcon, PiUser as LoginIcon } from "react-icons/pi";
import Image from "next/image";

type Props = {};

const Header = (props: Props) => {
  return (
    <Stack
      direction="row"
      spacing={2}
      justifyContent={"center"}
      alignItems={"center"}
      sx={{
        p: "2rem",
        position:"fixed",
        width:"100%",
      }}
    >
      {/* will be used in future */}
      {/* <Box sx={{ width: "5rem" }} /> */}

      {/* center logo */}
      <Box
        sx={{
          cursor: "pointer",
        }}
      >
        <Image
          alt="brand-logo"
          src={"/sozo-text.svg"}
          width={100}
          height={45}
        />
      </Box>

      {/* right side actions */}
      <Stack
        direction="row"
        spacing={3}
        justifyContent={"space-between"}
        alignItems={"center"}
      >
        {/* search button */}
        {/* <Box
          sx={{
            width: "8rem",
            cursor: "pointer",
          }}
        >
          <Typography sx={{ fontSize: "0.8rem" }}>Search</Typography>
          <Box sx={{ borderBottom: "0.06rem solid black" }} />
        </Box> */}

        {/* login button */}
        {/* <Box
          sx={{
            cursor: "pointer",
          }}
        >
          <LoginIcon size={"1.2rem"} />
        </Box> */}

        {/* cart */}
        {/* <Box
          sx={{
            cursor: "pointer",
          }}
        >
          <CartIcon size={"1.3rem"} />
        </Box> */}
      </Stack>
    </Stack>
  );
};

export default Header;
