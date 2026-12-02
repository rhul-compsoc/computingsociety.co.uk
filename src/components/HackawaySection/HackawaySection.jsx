import React from "react";
import HeroSection from "../HeroSection/HeroSection";
import {
  container,
  hackawayHeroSection,
  subtitle,
} from "./HackawaySection.module.scss";
import HackawayLogo from "./hackaway-logo.png";

const HackawaySection = ({ height = "full", children }) => (
  <HeroSection
    name=""
    height={height}
    className={hackawayHeroSection}
  >
    <div className={container}>
      <img src={HackawayLogo} alt="Royal Hackaway V10" />
      <h2 className={subtitle}>20th February - 21st February 2027</h2>
    </div>
    {children}
  </HeroSection>
);

export default HackawaySection;
