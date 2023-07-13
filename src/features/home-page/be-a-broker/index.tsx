import React, { useEffect } from "react";
import ReactPlayer from "react-player";
import {
  ClockIcon,
  HeartIcon,
  PhoneIcon,
  PlayIcon,
  RealEstateAgent,
  TheBestBusinessCanGet,
} from "../../../assets/images";
import { LaunchDemoButtonOutline } from "../../../components/launch-demo-button";
import SignupButton from "../../../components/signup-button";
import { useIsMobile } from "../../../hooks/common.hooks";
import "./be-a-broker.scss";

type KeyBenefitItemProps = {
  icon: string;
  text: string;
};

const KeyBenefitItem = ({ icon, text }: KeyBenefitItemProps) => (
  <div className="be-a-broker-key-benefit__item">
    <img src={icon} alt="" />
    <div>{text}</div>
  </div>
);

const keyBenefits = [
  { icon: PhoneIcon, text: "Personalised app experience" },
  { icon: HeartIcon, text: "Increase brand retention & referrals" },
  { icon: ClockIcon, text: "Increase efficiencies and increase revenue" },
];

const BeABroker = () => {
  const isMobile = useIsMobile();
  const [isVideoOpen, setIsVideoOpen] = React.useState(false);
  const handleOpenVideo = (state) => {
    setIsVideoOpen(state);
  };
  useEffect(() => {
    if (isVideoOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isVideoOpen]);
  return (
    <div className="be-a-broker">
      <div className="be-a-broker__content">
        <div className="be-a-broker-content__container">
          <div className="be-a-broker-content__header">
            <div className="be-a-broker-content__header-top">
              Be The Pro
              <span className="dot-char">.</span>
            </div>

            <div className="be-a-broker-content__header-bottom">
              Your Clients <span className="highlight-content">Need</span>
            </div>

            <div className="be-a-broker-content__decoration-text">#1</div>
          </div>
          <div className="be-a-broker-content__context">
            Gain a 360 view of your clients wealth and give them the best
            experience in the market.
          </div>

          <div
            className="be-a-broker-content__how-it-work"
            onClick={() => handleOpenVideo(true)}
          >
            <span>How it work</span>
            <img src={PlayIcon} alt="" />
            {isVideoOpen && (
              <div
                className="video-player__overlay"
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenVideo(false);
                }}
              >
                <div
                  className="video-player__wrapper"
                  onClick={(e) => e.stopPropagation()}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      handleOpenVideo(false);
                    }
                  }}
                >
                  <ReactPlayer
                    width="100%"
                    height="100%"
                    controls
                    // playing
                    url="https://d1rndq5v7rs3ry.cloudfront.net/Wealth+X+P2C+Export.mp4"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="be-a-broker-content__signup-button">
          <SignupButton />
        </div>
        <div className="be-a-broker-content-footer">
          <div className="be-a-broker-content-footer__the-best-business">
            <img src={TheBestBusinessCanGet} alt="" />
          </div>
        </div>
        <div className="be-a-broker__broker-image">
          <img src={RealEstateAgent} alt="" />
        </div>
      </div>
      <div className="be-a-broker__gradient-line" />

      <div className="be-a-broker-key-benefit">
        <div className="be-a-broker-key-benefit__container">
          <div className="be-a-broker-key-benefit__wrapper">
            <div className="be-a-broker-key-benefit__title">Key Benefits</div>
            {keyBenefits.map((item) => (
              <KeyBenefitItem
                key={item.text}
                icon={item.icon}
                text={item.text}
              />
            ))}
          </div>
          <div className="be-a-broker-key-benefit__button-container">
            <LaunchDemoButtonOutline />
            <SignupButton />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeABroker;
