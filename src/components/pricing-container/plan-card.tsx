import React from "react";
import { DollarIcon } from "../../assets/images";
import Checkbox from "../../assets/svg-components/Checkbox";
import "./pricing-container.scss";

const PlanDetails = ({ planDetails }) => {
  const parseDetailContent = (detail) => {
    const parts = detail.split(/(<b>.*?<\/b>)/i);
    return parts.map((part) => {
      const boldMatch = part.match(/<b>(.*?)<\/b>/i);
      if (boldMatch) {
        return (
          <span key={`${detail}-${part}`} className="bold-content">
            {boldMatch[1]}
          </span>
        );
      }
      if (part.trim()) {
        return (
          <span key={`${detail}-${part}`} className="regular-content">
            {part}
          </span>
        );
      }
      return null;
    });
  };

  return (
    <div className="plan-details">
      {planDetails.map((detail, index) => (
        <div
          key={`${detail}`}
          className={`${
            index === 0 ? "plan-detail-header" : "plan-detail-item"
          }`}
        >
          {parseDetailContent(detail)}
        </div>
      ))}
    </div>
  );
};

const PlanCard = ({ plan, isSelected, onSubmit, planIndex }) => {
  const priceDescription = (
    <div className="price-description-container">
      <div className="price-container">
        <div className="price-value">{plan.price}</div>
      </div>
      <div className="price-description">
        <div className="price-description-item">Per Company and Broker</div>
        <div className="price-description-item">Per Month</div>
      </div>
    </div>
  );

  const defaultActionButtonText =
    plan.price === "0" ? "Get Started" : "Upgrade";
  const actionButtonText = isSelected ? "Selected" : defaultActionButtonText;
  return (
    <div className={`pricing-card ${isSelected ? "selected" : ""}`}>
      <div className="title">{plan.name}</div>
      <div className="price">
        <div className="price-icon">
          <img src={DollarIcon} alt="Dollar Icon" />
        </div>
        {priceDescription}
      </div>
      {plan.planDetails && plan.planDetails.length > 0 && (
        <PlanDetails planDetails={plan.planDetails} />
      )}
      <button
        className={`upgrade-button plan-${planIndex + 1}`} // plan-index is used for GTM event tracking, please do not change
        type="submit"
        disabled={isSelected}
        onClick={onSubmit}
      >
        {actionButtonText}
      </button>
      <div className="features">
        <div className="feature-title">{plan.features[0].description}</div>
        <div className="feature-list">
          {plan.features.slice(1).map(
            (feature) =>
              feature.description !== "" && (
                <div key={feature} className="feature-item">
                  <Checkbox />
                  {feature.description}
                </div>
              )
          )}
        </div>
      </div>
    </div>
  );
};

export default PlanCard;
