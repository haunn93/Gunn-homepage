import React from "react";
import ReactPlayer from "react-player";
import { BrandingConsistencyThumbnailImage } from "../../../assets/images";
import "./contact-session.scss";
import { useBackofficeURL } from "../../../hooks/common.hooks";

type ReinforcementAndContactSectionProps = {
  dataCalLink: string;
  dataCalConfig: string;
  dataCalNamespace: string;
};
const ReinforcementAndContactSection = ({
  dataCalLink,
  dataCalConfig,
  dataCalNamespace,
}: ReinforcementAndContactSectionProps) => {
  const handleNavigateSignupPage = (url: string) => {
    window.location.href = `${url}/signup`;
  };
  const backOfficeURL = useBackofficeURL();
  return (
    <div className="reinforcement-and-contact-section-container">
      <div className="contact-section-reinforcement-container">
        <div className="contact-section-reinforcement-content-container">
          <div className="contact-section-reinforcement-main-content">
            <div className="contact-section-reinforcement-main-content__headline">
              Consistency matters most for your brand
            </div>
            <div className="contact-section-reinforcement-main-content__subHeadline">
              The power of an
              <span className="contact-section-reinforcement-main-content__subHeadline--underlined-primary-text">
                &nbsp;all in one
              </span>
            </div>
          </div>
          <div className="contact-section-cta-buttons-container--desktop">
            <div
              className="contact-section-cta-button contact-section-cta-button__book-call-back"
              data-cal-link={dataCalLink}
              data-cal-config={dataCalConfig}
              data-cal-namespace={dataCalNamespace}
            >
              Book call back
            </div>
            <div
              className="contact-section-cta-button contact-section-cta-button__sign-up"
              onClick={() => handleNavigateSignupPage(backOfficeURL)}
            >
              Sign-up
            </div>
          </div>
        </div>
        <div className="contact-section-proof-video-container">
          <ReactPlayer
            url="https://d1rndq5v7rs3ry.cloudfront.net/videos/branding_consistency_desktop.mp4"
            playing
            controls
            light={
              <img
                src={BrandingConsistencyThumbnailImage}
                alt="thumbnail"
                style={{ width: "100%" }}
              />
            }
            className="contact-section-proof-video"
            playsinline
          />
          <div className="contact-section-proof-video-container-shadow-box__inner" />
          <div className="contact-section-proof-video-container-shadow-box__outer" />
        </div>
      </div>
      <div className="contact-section-container">
        <div className="contact-section-wrapper">
          <div className="contact-section-main-content-container">
            <div className="contact-section-content__headline">
              Upgrade your offering!
            </div>
            <div className="contact-section-content__subHeadline">
              Call me direct if you like. Clint 0416 338 438
            </div>
          </div>
          <div className="contact-section-cta-buttons-container__direct-call">
            <div
              className="contact-section-cta-button__outlined"
              onClick={() => handleNavigateSignupPage(backOfficeURL)}
            >
              Book Call Back
            </div>
            <div
              className="contact-section-cta-button__outlined"
              onClick={() => handleNavigateSignupPage(backOfficeURL)}
            >
              Signup
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReinforcementAndContactSection;
