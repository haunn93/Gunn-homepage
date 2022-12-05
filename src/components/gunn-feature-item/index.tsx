import React from "react";
import "./gunn-feature-item.scss";

type GunnFeaturesProps = {
  title: string;
  icon: string;
  content: string;
};

const GunnFeatureItem = ({ title, icon, content }: GunnFeaturesProps) => (
  <div className="gunn-features-item ">
    <div className="gunn-features-item__icon">
      <img src={icon} alt="" />
    </div>
    <div className="gunn-features-item__content">
      <div className="gunn-features-item__heading">{title}</div>
      <div className="gunn-features-item__description">{content}</div>
    </div>
  </div>
);
export default GunnFeatureItem;
