import classNames from "classnames";
import React from "react";
import "./gunn-feature-item.scss";

type GunnFeaturesProps = {
  title: string;
  icon: string;
  content: string;
  selected?: boolean;
};

const GunnFeatureItem = ({
  title,
  icon,
  content,
  selected = true,
}: GunnFeaturesProps) => (
  <div className={classNames("gunn-features-item", { selected })}>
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
