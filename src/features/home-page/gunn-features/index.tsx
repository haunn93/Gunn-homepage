import React from "react";
import { GunnBackground, GunnFeatureImage } from "../../../assets/images";
import { GUNN_FEATURES } from "../../../commons/enum";
import CustomButton from "../../../components/custom-button";
import GunnFeatureItem from "../../../components/gunn-feature-item";
import LaunchDemoButton from "../../../components/launch-demo-button";
import "./gunn-features.scss";

const GunnFeatures = () => (
  <div className="gunn-features">
    <div className="gunn-features-content">
      <div className="gunn-features-content__wrapper">
        <div className="gunn-features-content__title">
          Jamm Packed With Features<span>.</span>
        </div>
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
        <div className="gunn-features-content__button-container">
          <CustomButton title="Signup" outline />
          <LaunchDemoButton />
        </div>
        <div className="gunn-features-content__gunn-icon">
          <img src={GunnBackground} alt="" />
        </div>
      </div>
    </div>
    <div className="gunn-features-image">
      <img src={GunnFeatureImage} alt="" />
    </div>
  </div>
);

export default GunnFeatures;
