import { Stack } from "@mui/material";
import Image from "next/image";
import React from "react";

type Props = {};

const Footer = (props: Props) => {
  return (
    <Stack direction={"column-reverse"} p={"2rem"}>
      <Image
        alt="brand-icon-logo"
        src={"/logo-sozo.png"}
        width={50}
        height={55}
      />
    </Stack>
  );
};

export default Footer;
