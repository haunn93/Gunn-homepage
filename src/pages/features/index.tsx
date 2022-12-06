import React, { useEffect, useState } from "react";
import { GunnBackground } from "../../assets/images";

import { GUNN_FEATURES } from "../../commons/enum";
import { GunnFeature } from "../../commons/types";
import CustomButton from "../../components/custom-button";
import GunnFeatureItem from "../../components/gunn-feature-item";
import LaunchDemoButton from "../../components/launch-demo-button";
import "./features.scss";

const Features = () => {
  const [selectedFeature, setSelectedFeature] = useState<GunnFeature>({
    title: "",
    icon: "",
    content: "",
    featureContent: "",
  });

  useEffect(() => {
    if (!selectedFeature.title) {
      setSelectedFeature(GUNN_FEATURES[0]);
    }
  }, [selectedFeature.title]);

  const handleSetSelectedFeature = (value: GunnFeature) => {
    setSelectedFeature(value);
  };
  const renderGunnFeatureItem = () =>
    GUNN_FEATURES.map((feature) => {
      const { icon, title, content } = feature;
      return (
        <div key={title} onClick={() => handleSetSelectedFeature(feature)}>
          <GunnFeatureItem
            icon={icon}
            title={title}
            content={content}
            selected={selectedFeature.title === title}
          />
        </div>
      );
    });

  return (
    <div className="features">
      <div className="features__header">
        Features that will blow your mind<span>.</span>
      </div>
      <div className="features__feature-list">{renderGunnFeatureItem()}</div>
      <div className="features__small-content">Many more features coming.</div>
      <div className="features__feature-content">
        <div className="feature-content">
          <div className="feature-content__icon">
            <img src={selectedFeature.icon} alt="" />
          </div>
          <div className="feature-content__content-container">
            <div className="feature-content__header">
              {selectedFeature.title}
              <img src={GunnBackground} alt="" />
            </div>
            <div className="feature-content__content">
              {selectedFeature.featureContent}
            </div>
          </div>
        </div>
        <div className="feature-content__button-container">
          <CustomButton title="Signup" outline />
          <LaunchDemoButton />
        </div>
      </div>
    </div>
  );
};

export default Features;
