import React, { useEffect, useState } from "react";

import { GUNN_FEATURES } from "../../commons/enum";
import { GunnFeature } from "../../commons/types";
import BookACall from "../../components/book-a-call-component";
import GunnFeatureItem from "../../components/gunn-feature-item";
import LaunchDemoButton from "../../components/launch-demo-button";
import { SignupButtonOutline } from "../../components/signup-button";
import { useIsMobile } from "../../hooks/common.hooks";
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
  const isMobile = useIsMobile();
  const renderGunnFeatureItem = () =>
    GUNN_FEATURES.map((feature) => {
      const { icon, title, content } = feature;
      return (
        <div
          className="gunn-features-item__container"
          key={title}
          onClick={() => handleSetSelectedFeature(feature)}
        >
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
      {!isMobile && (
        <div className="features__small-content">
          Many more features coming.
        </div>
      )}
      <div className="features__feature-content">
        <div className="feature-content">
          {!isMobile && (
            <div className="feature-content__icon">
              <img src={selectedFeature.icon} alt="" />
            </div>
          )}
          <div className="feature-content__content-container">
            <div className="feature-content__header">
              {selectedFeature.title}
              {!isMobile && (
                <div className="feature-content__decoration-text">Gunn</div>
              )}
            </div>
            <div className="feature-content__content">
              {selectedFeature.featureContent}
            </div>
          </div>
        </div>
        {!isMobile && (
          <div className="feature-content__button-container">
            <SignupButtonOutline />
            <LaunchDemoButton />
          </div>
        )}
      </div>
      {isMobile && (
        <div className="pricing-book-a-call">
          <BookACall header="Get In Touch" />
          {!isMobile && (
            <div className="pricing-book-a-call__slogan">
              <div>We do what others can&apos;t.</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Features;
