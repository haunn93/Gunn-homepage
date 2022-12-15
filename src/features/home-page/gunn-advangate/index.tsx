import React from "react";
import {
  CheckIcon,
  IphoneMockup,
  MaintainClientForLife,
  WealthPro,
} from "../../../assets/images";
import { useIsMobile } from "../../../hooks/common.hooks";
import "./gunn-advantage.scss";

type GunnAdvantageProps = {
  text: string;
};

const GunnAdvantageItem = ({ text }: GunnAdvantageProps) => (
  <div className="gunn-advantage-content__item">
    <div>{text}</div>
    <img src={CheckIcon} alt="" />
  </div>
);

const gunnAdvantages = [
  "$0 Startup Cost and Free To Use",
  "Instant Custom Branded Experience",
  "Advanced Client Management",
  "Desktop, iPad, IOS & Android",
];

const GunnAdvantage = () => {
  const isMobile = useIsMobile();
  return (
    <>
      <div className="gunn-advantage">
        <div className="gunn-advantage-application">
          <div className="gunn-advantage-application__container">
            <div className="gunn-advantage-application__header">
              Your Brand, Your Way.
            </div>
            <div className="gunn-advantage-application__image">
              <img src={IphoneMockup} alt="" />
            </div>
            <div className="gunn-advantage-application__app-name">
              <img src={WealthPro} alt="" />
            </div>
          </div>
        </div>
        <div className="gunn-advantage-content">
          <div className="gunn-advantage-content__container">
            <div className="gunn-advantage-content__wrapper">
              <div className="gunn-advantage-content__header">
                There Ain&apos;t Nothing Like This<span>.</span>
                {!isMobile && (
                  <div className="gunn-advantage-content__decoration-text">
                    Gunn
                  </div>
                )}
              </div>
              {isMobile ? (
                <div className="gunn-advantage-content__description">
                  The best digital experience to offer your clients and it’s
                  100% free to use.
                </div>
              ) : (
                gunnAdvantages.map((item) => (
                  <GunnAdvantageItem key={item} text={item} />
                ))
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="gunn-advantage-footer">
        <img src={MaintainClientForLife} alt="" />
      </div>
    </>
  );
};

export default GunnAdvantage;
