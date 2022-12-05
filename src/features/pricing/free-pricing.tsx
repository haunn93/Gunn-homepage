import React from "react";
import { GunnBackground, ZeroDollar } from "../../assets/images";

const FreePricing = () => (
  <div className="pricing-heading">
    <div className="pricing-heading__image">
      <img src={ZeroDollar} alt="" />
    </div>
    <div className="pricing-heading__free-pricing">
      <div className="pricing-heading__free-pricing-header">
        Free Pricing<span>.</span>
        <img src={GunnBackground} alt="" />
      </div>
      <div className="pricing-heading__free-pricing-content">
        We are taking bold new approach to offering value to advisors.
      </div>
    </div>
  </div>
);

export default FreePricing;
