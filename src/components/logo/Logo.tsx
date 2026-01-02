import React from "react";
import { ReactComponent as LogoL } from "../../assets/logo_L.svg";
import { ReactComponent as LogoM } from "../../assets/logo_M.svg";
import { ReactComponent as LogoS } from "../../assets/logo_S.svg";
import { ReactComponent as LoginLogoL } from "../../assets/logo_login_L.svg";
import { ReactComponent as LoginLogoS } from "../../assets/logo_login_S.svg";
import { LogoProps } from "./types";

export default function Logo({ size }: LogoProps) {
  switch (size) {
    case "l":
      return <LogoL />;
    case "m":
      return <LogoM />;
    case "s":
      return <LogoS />;
    case "login-l":
      return <LoginLogoL />;
    case "login-s":
      return <LoginLogoS />;
    default:
      return <LogoS />;
  }
}
