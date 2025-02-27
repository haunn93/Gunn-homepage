import type { PageProps } from "gatsby";
import React from "react";
import BeABroker from "../features/home-page/be-a-broker";
import Devices from "../features/home-page/devices";
import GunnAdvantage from "../features/home-page/gunn-advangate";
import GunnContact from "../features/home-page/gunn-contact";
import GunnFeatures from "../features/home-page/gunn-features";
import HeroSection from "../features/home-page/hero-section";
import UspSection from "../features/home-page/unique-selling-proposition";

// Hero section
// -> Headline
// -> Subheadline
// -> Signup button (Call to action button)
// -> Key benefits container

// Reinforcement section
// Headline
// SubHeadline
// CTA buttons
// Proof video

// Unique selling proposition section (USP section)
// Title
// Offering features container

// Product profits section
// Hero image
// Profit container
// -> Profit container headline
// -> Profit container subheadline
// -> Profit container items
// -> Profit container CTA button

// Reinforcement section

// Contact section
// -> Headline
// -> SubHeadline
// -> CTA buttons

// Footer

// 330 => 336
// 96
// 128
const IndexPage: React.FC<PageProps> = () => (
  <>
    <HeroSection />
    <UspSection />
    {/* <BeABroker />
    <GunnAdvantage />
    <GunnFeatures />
    <Devices />
    <GunnContact /> */}
  </>
);

export default IndexPage;
