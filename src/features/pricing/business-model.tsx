import React from "react";
import { BusinessModelImage } from "../../assets/images";
import { useIsTablet } from "../../hooks/common.hooks";

const BusinessModel = () => {
  const isTablet = useIsTablet();
  return (
    <div className="pricing-business-modal">
      <div className="pricing-business-modal__container">
        <div className="pricing-business-modal__wrapper">
          <div className="pricing-business-modal__header">
            Our Business Model<span>.</span>
            {!isTablet && (
              <div className="pricing-business-modal__decoration-text">New</div>
            )}
          </div>
          <p className="pricing-business-modal__content">
            We took a bold new approach to fund our technology with a home loan
            product rather than charging you like a traditional SAAS provider.
          </p>
          <p className="pricing-business-modal__content">
            We are a partner, helping you succeed in your business and our home
            loan products are never sent directly to your clients, you keep the
            relationship and we act like your helper to offer compelling offers.
          </p>
          <p className="pricing-business-modal__content">
            The outcome is you can industry leading technology for free, with
            added support to help you succeed.
          </p>
        </div>
      </div>
      <div className="pricing-business-modal__image">
        <img src={BusinessModelImage} alt="" />
      </div>
    </div>
  );
};

export default BusinessModel;
