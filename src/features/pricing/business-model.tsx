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
            We took the approach to fund the product with a home loan product
            rather than charging you like a traditional SAAS provider. We act
            like a partner that helps you service your clients and have a vested
            internets in being you succeed.
          </p>
          <p className="pricing-business-modal__content">
            We have the tech, you have the clients and we work together to
            service them in their best interest. Our home loan products are
            never sent directly to your clients, you keep the relationship and
            we act like your helper to offer compelling offers.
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
