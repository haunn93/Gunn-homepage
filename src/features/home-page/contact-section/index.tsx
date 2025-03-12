import React from "react";
import { navigate } from "gatsby";
import { BrandingConsistencyThumbnailImage } from "../../../assets/images";
import "./contact-session.scss";
import { useBackofficeURL } from "../../../hooks/common.hooks";
import VideoPlayer from "../../../components/VideoPlayer";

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
    // reinforcement-and-contact-section-container classname is used for GTM event tracking, please do not change
    <div className="reinforcement-and-contact-section-container">
      <div className="contact-section-reinforcement-container">
        <div className="contact-section-reinforcement-content-container">
          <div className="contact-section-reinforcement-main-content">
            <div className="contact-section-reinforcement-main-content__headline">
              Consistency matters most for your brand
              <span className="contact-section-reinforcement-main-content__headline--primary-color">
                !
              </span>
            </div>
            <div className="contact-section-reinforcement-main-content__subHeadline contact-section-hidden-lg-only">
              The power of an
              <span className="contact-section-reinforcement-main-content__subHeadline--underlined-primary-text">
                &nbsp;all in one
              </span>
            </div>
          </div>
          <div className="contact-section-cta-buttons-container--desktop contact-section-hidden-lg-only">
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
              onClick={() => {
                window.location.href = `${window.location.origin}/signup`;
              }}
            >
              Sign-up
            </div>
          </div>
        </div>
        <div className="contact-section-proof-video-wrapper">
          <VideoPlayer
            url="https://d1rndq5v7rs3ry.cloudfront.net/videos/branding_consistency_desktop_720.mp4"
            poster={BrandingConsistencyThumbnailImage}
          />
        </div>
        <div className="contact-section-reinforcement-sub-content contact-section-show-lg-only">
          <div className="contact-section-reinforcement-main-content__subHeadline">
            The power of an
            <span className="contact-section-reinforcement-main-content__subHeadline--underlined-primary-text">
              &nbsp;all in one
            </span>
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
              onClick={() => {
                window.location.href = `${window.location.origin}/signup`;
              }}
            >
              Sign-up
            </div>
          </div>
        </div>
      </div>
      <div className="contact-section-container">
        <div className="contact-section-wrapper">
          <div className="contact-section-main-content-container">
            <div className="contact-section-content__headline">
              Upgrade your offering!
            </div>
            <div className="contact-section-content__subHeadline">
              Call me direct if you like.{" "}
              <br className="contact-section-show-lg-n-xxl-only" /> Clint 0416
              338 438
            </div>
          </div>
          <div className="contact-section-cta-buttons-container__direct-call">
            <div
              className="contact-section-cta-button__outlined"
              data-cal-link={dataCalLink}
              data-cal-config={dataCalConfig}
              data-cal-namespace={dataCalNamespace}
            >
              Book Call Back
            </div>
            <div
              className="contact-section-cta-button__outlined"
              onClick={() => {
                window.location.href = `${window.location.origin}/signup`;
              }}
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
