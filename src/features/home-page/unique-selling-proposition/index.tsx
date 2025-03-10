import React from "react";

import {
  DigitalFactFindIcon,
  MarketingMaterialIcon,
  RetentionIcon,
  WealthAppIcon,
  WebsiteIcon,
  WalkthroughE2eThumbnailImage,
} from "../../../assets/images";

import "./unique-selling-proposition.scss";
import { useBackofficeURL } from "../../../hooks/common.hooks";
import VideoPlayer from "../../../components/VideoPlayer";

const uspItems = [
  {
    title: "Marketing Material",
    icon: MarketingMaterialIcon,
    description:
      "A bunch of royalty free marketing material to get you started.",
    url: "https://d1rndq5v7rs3ry.cloudfront.net/videos/marketing_material_720.mp4",
  },
  {
    title: "Website",
    icon: WebsiteIcon,
    description:
      "Website templates and hosting done by us. Just forward a domain.",
    url: "https://d1rndq5v7rs3ry.cloudfront.net/videos/website_720.mov",
  },
  {
    title: "Digital Fact Find",
    icon: DigitalFactFindIcon,
    description:
      "Clean, high converting fact find that can be embedded or hosted by us.",
    url: "https://d1rndq5v7rs3ry.cloudfront.net/videos/digital_fact_find_720.mp4",
  },
  {
    title: "Wealth App",
    icon: WealthAppIcon,
    description:
      "A white labeled client facing app to keep clients engaged with your brand.",
    url: "https://d1rndq5v7rs3ry.cloudfront.net/videos/wealth_app_720.mp4",
  },
  {
    title: "Retention",
    icon: RetentionIcon,
    description:
      "Identify at risk of churn clients,  smart triggers about key clients movements.",
    url: "https://d1rndq5v7rs3ry.cloudfront.net/videos/retention_720.mp4",
  },
];

type UspItemProps = {
  title: string;
  icon: string;
  description: string;
  url: string;
};

const UspItem = ({ title, icon, description, url }: UspItemProps) => (
  <div className="usp-item__container">
    <div className="usp-item__header">
      <div className="usp-item__title">{title}</div>
      <div className="usp-item__icon">
        <img src={icon} alt="" />
      </div>
    </div>
    <div className="usp-item__description">{description}</div>
    <div className="usp-item__proof-video-wrapper">
      <video autoPlay playsInline loop muted className="usp-item__proof-video">
        <source src={url} type="video/mp4" />
      </video>
    </div>
  </div>
);
// // @media (--xxl-n-above) {
// //   width: 50%;
// // }

// // @media (--xxl-only) {
// // }

// @media (--xl-only) {
//   flex-direction: column;
//   background-color: red;
// }

// @media (--lg-only) {
//   background-color: blue;
// }

// @media (--md-n-below) {
//   padding-right: var(--usp-reinforcement-padding);
//   flex-direction: column;
//   gap: 96px;
// }
type UspSectionProps = {
  dataCalLink: string;
  dataCalConfig: string;
  dataCalNamespace: string;
};
const UspSection = ({
  dataCalLink,
  dataCalConfig,
  dataCalNamespace,
}: UspSectionProps) => {
  const handleNavigateSignupPage = (url: string) => {
    window.location.href = `${url}/signup`;
  };
  const backOfficeURL = useBackofficeURL();
  return (
    <div className="usp-section">
      <div className="usp-reinforcement-container">
        <div className="usp-reinforcement-content-container">
          <div className="usp-reinforcement-main-content">
            <div className="usp-reinforcement-main-content__headline">
              Save thousands and grow like crazy
              <span className="usp-reinforcement-main-content__headline--primary-color">
                !
              </span>
            </div>
            <div className="usp-reinforcement-main-content__subHeadline hidden-lg-only">
              Take your brokerage to
              <span className="usp-reinforcement-main-content__subHeadline--underlined-primary-text">
                &nbsp;the next level&nbsp;
              </span>
            </div>
          </div>
          <div className="usp-cta-buttons-container--desktop hidden-lg-only">
            <div
              className="usp-cta-button usp-cta-button__book-call-back"
              data-cal-link={dataCalLink}
              data-cal-config={dataCalConfig}
              data-cal-namespace={dataCalNamespace}
            >
              Book call back
            </div>
            <div
              className="usp-cta-button usp-cta-button__sign-up"
              onClick={() => handleNavigateSignupPage(backOfficeURL)}
            >
              Sign-up
            </div>
          </div>
        </div>
        <div className="usp-proof-video-wrapper">
          <VideoPlayer
            url="https://d1rndq5v7rs3ry.cloudfront.net/videos/walkthrough_end_to_end_digital_720.mp4"
            poster={WalkthroughE2eThumbnailImage}
          />
        </div>
        <div className="usp-reinforcement-sub-content show-lg-only">
          <div className="usp-reinforcement-main-content__subHeadline">
            Take your brokerage to
            <span className="usp-reinforcement-main-content__subHeadline--underlined-primary-text">
              &nbsp;the next level&nbsp;
            </span>
          </div>
          <div className="usp-cta-buttons-container--desktop">
            <div
              className="usp-cta-button usp-cta-button__book-call-back"
              data-cal-link={dataCalLink}
              data-cal-config={dataCalConfig}
              data-cal-namespace={dataCalNamespace}
            >
              Book call back
            </div>
            <div
              className="usp-cta-button usp-cta-button__sign-up"
              onClick={() => handleNavigateSignupPage(backOfficeURL)}
            >
              Sign-up
            </div>
          </div>
        </div>
        <div
          className="usp-cta-buttons-container--mobile"
          onClick={() => handleNavigateSignupPage(backOfficeURL)}
        >
          Upgrade
        </div>
      </div>
      <div className="usp-container">
        <div className="usp-container__headline">
          Plug and play or use the elements you need.
        </div>
        <div className="usp-container__items-container">
          <div className="usp-container__items">
            {uspItems.map((item) => (
              <UspItem
                key={item.title}
                title={item.title}
                icon={item.icon}
                description={item.description}
                url={item.url}
              />
            ))}
          </div>
        </div>
        <div className="usp-price">All this from $79 Per Month.</div>
      </div>
    </div>
  );
};

export default UspSection;
