import React from "react";
import { DollarSign, DollarSignSmall } from "../../assets/images";
import { useIsMobile } from "../../hooks/common.hooks";

const FreePricing = () => {
  const isMobile = useIsMobile();
  return (
    <div className="pricing-heading">
      {!isMobile && (
        <div className="pricing-heading__icon">
          <div className="pricing-heading__image">
            <img src={DollarSign} alt="" />
          </div>
          <div className="pricing-heading__value">0</div>
        </div>
      )}

      <div className="pricing-heading__free-pricing">
        <div className="pricing-heading__free-pricing-header">
          {isMobile && (
            <div className="pricing-heading__icon">
              <div className="pricing-heading__image">
                <img src={DollarSignSmall} alt="" />
              </div>
              <div className="pricing-heading__value">0</div>
            </div>
          )}
          Free Pricing<span>.</span>
          <div className="pricing-heading__decoration-text">Gunn</div>
        </div>
        <div className="pricing-heading__free-pricing-content">
          We are taking bold new approach to offering value to advisors.
        </div>
      </div>
    </div>
  );
};

export default FreePricing;
