import React from "react";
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
  return (
    <div className="be-a-broker">
      <div className="be-a-broker__content">
        <div className="be-a-broker-content__container">
          <div className="be-a-broker-content__header">
            <div className="be-a-broker-content__header-top">
              Be The Pro
              <span className="dot-char">.</span>
            </div>
            {!isMobile && (
              <div className="be-a-broker-content__header-top">
                Your Clients <span className="highlight-content">Need</span>
              </div>
            )}

            <div className="be-a-broker-content__decoration-text">#1</div>
          </div>
          <div className="be-a-broker-content__context">
            Gain a 360 view of your clients wealth and give them the best
            experience in the market.
          </div>
          {!isMobile && (
            <div className="be-a-broker-content__how-it-work">
              <span>How it work</span>
              <img src={PlayIcon} alt="" />
            </div>
          )}
        </div>
        {isMobile && (
          <div className="be-a-broker-content__signup-button">
            <SignupButton />
          </div>
        )}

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
      {!isMobile && (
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
      )}
    </div>
  );
};

export default BeABroker;
