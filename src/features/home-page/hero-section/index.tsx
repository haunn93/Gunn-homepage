import React from "react";
import { navigate } from "gatsby";
import {
  DoubleHeartIcon,
  HeroDesktopViewThumbnailImage,
  HeroMobileViewThumbnailImage,
  MobileIcon,
  TimerIcon,
} from "../../../assets/images";

import "./hero-section.scss";
import { useBackofficeURL, useIsMobile } from "../../../hooks/common.hooks";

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

type HeroSectionProps = {
  dataCalLink: string;
  dataCalConfig: string;
  dataCalNamespace: string;
};

const HeroSection = ({
  dataCalLink,
  dataCalConfig,
  dataCalNamespace,
}: HeroSectionProps) => {
  const isMobile = useIsMobile();
  const heroVideoSrc = isMobile
    ? "https://d1rndq5v7rs3ry.cloudfront.net/videos/hero_mobile_view_720.mp4"
    : "https://d1rndq5v7rs3ry.cloudfront.net/videos/hero_desktop_view_720.mp4";
  const heroVideoPoster = isMobile
    ? HeroMobileViewThumbnailImage
    : HeroDesktopViewThumbnailImage;

  const handleNavigateSignupPage = (url: string) => {
    window.location.href = `${url}/signup`;
  };

  const backOfficeURL = useBackofficeURL();

  return (
    // hero-section classname is used for GTM event tracking, please do not change
    <div className="hero-section">
      <video
        autoPlay
        playsInline
        muted
        loop
        className="hero-video"
        poster={heroVideoPoster}
      >
        <source src={heroVideoSrc} type="video/mp4" />
      </video>
      <div className="main-content-container">
        <div className="headline-container">
          Attract, Settle & Retain More{" "}
          <span className="headline__underlined-text">Clients</span>
          <span className="headline__primary-color">.</span>
        </div>
        <div className="subHeadline-container">
          From first touch, loan application, retention and referrals, we got
          you covered.
        </div>
        <div className="hero-cta-buttons-container">
          <div
            className="hero-cta-button"
            onClick={() => {
              window.location.href = `${window.location.origin}/signup`;
            }}
          >
            Signup
          </div>
          <div
            className="hero-cta-button"
            data-cal-link={dataCalLink}
            data-cal-config={dataCalConfig}
            data-cal-namespace={dataCalNamespace}
          >
            Request call back
          </div>
        </div>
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
};

export default HeroSection;
