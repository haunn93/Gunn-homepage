import { navigate } from "gatsby";
import React from "react";
import { GunnFeatureImage } from "../../../assets/images";
import { GUNN_FEATURES } from "../../../commons/enum";
import CustomButton from "../../../components/custom-button";
import GunnFeatureItem from "../../../components/gunn-feature-item";
import LaunchDemoButton from "../../../components/launch-demo-button";
import { SignupButtonOutline } from "../../../components/signup-button";
import { useIsMobile } from "../../../hooks/common.hooks";
import "./gunn-features.scss";

const GunnFeatures = () => {
  const isMobile = useIsMobile();
  return (
    <div className="gunn-features">
      <div className="gunn-features-content">
        <div className="gunn-features-content__wrapper">
          <div className="gunn-features-content__header">
            Jamm Packed With Features<span>.</span>
            <div className="gunn-features-content__decoration-text">Gunn</div>
          </div>
          <div className="funn-features-content__features-container">
            <div className="gunn-features-content__features">
              {GUNN_FEATURES.map((item) => (
                <GunnFeatureItem
                  key={item.title}
                  title={item.title}
                  icon={item.icon}
                  content={item.content}
                />
              ))}
            </div>
          </div>

          <div className="gunn-features-content__button-container">
            <SignupButtonOutline />
            {!isMobile ? (
              <LaunchDemoButton />
            ) : (
              <CustomButton
                title="See All Features"
                onClick={() => {
                  navigate("features");
                }}
              />
            )}
          </div>
        </div>
      </div>
      <div className="gunn-features-image">
        <img src={GunnFeatureImage} alt="" />
      </div>
    </div>
  );
};

export default GunnFeatures;
