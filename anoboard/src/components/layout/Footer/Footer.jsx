// src/components/layout/Footer/Footer.jsx
import React from "react";
import { FooterContainer } from "./Footer.styles";

const Footer = () => {
  return (
    <FooterContainer>
      &copy; {new Date().getFullYear()} AnoBoard. All rights reserved.
    </FooterContainer>
  );
};

export default Footer;
