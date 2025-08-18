import type { FC } from "react";
import logoImage from "@/assets/logo.png";

type LogoProps = {
  width?: number;
};

export const Logo: FC<LogoProps> = ({ width = 60 }) => {
  return <img src={logoImage} alt="Decentralized Masters" width={width} />;
};
