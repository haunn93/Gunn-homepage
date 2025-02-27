import React from "react";
import { DoubleHeartIcon, MobileIcon, TimerIcon } from "../../../assets/images";

import "./hero-section.scss";

const keyBenefits = [
  { icon: MobileIcon, text: "Personalised app experience" },
  { icon: DoubleHeartIcon, text: "Increase brand retention & referrals" },
  { icon: TimerIcon, text: "Increase efficiencies and increase revenue" },
];

type KeyBenefitItemProps = {
  icon: string;
  text: string;
};

const KeyBenefitItem = ({ icon, text }: KeyBenefitItemProps) => (
  <div className="key-benefits__item">
    <div className="key-benefits__image-container">
      <img src={icon} alt="" />
    </div>
    <div>{text}</div>
  </div>
);

const HeroSection = () => (
  <div className="hero-section">
    <video autoPlay muted loop className="hero-video">
      <source
        src="https://d1rndq5v7rs3ry.cloudfront.net/videos/hero_desktop_view.mov"
        type="video/mp4"
      />
    </video>
    <div className="main-content-container">
      <div className="headline-container">
        Attract, Settle & Retain More{" "}
        <span className="headline__underlined-text">Clients</span>
        <span className="headline__primary-color">.</span>
      </div>
      <div className="subHeadline-container">
        From first touch, loan application, retention and referrals, we got you
        covered.
      </div>
      <div className="hero-cta-button">Signup</div>
    </div>
    <div className="key-benefits-container">
      <div className="key-benefits__divider" />
      <div className="key-benefits__title">
        <span className="headline__underlined-text">Key </span>
        <span>Benefits</span>
      </div>
      <div className="key-benefits__items">
        {keyBenefits.map((item) => (
          <KeyBenefitItem key={item.text} icon={item.icon} text={item.text} />
        ))}
      </div>
      <div className="key-benefits__slogan">The best a business can get</div>
    </div>
  </div>
);

export default HeroSection;
