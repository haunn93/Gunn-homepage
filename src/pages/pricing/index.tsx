import React from "react";
import BookACall from "../../components/book-a-call-component";
import BusinessModel from "../../features/pricing/business-model";
import FreePricing from "../../features/pricing/free-pricing";
import { useIsMobile } from "../../hooks/common.hooks";
import "./pricing.scss";

const Pricing = () => {
  const isMobile = useIsMobile();
  return (
    <>
      <div className="pricing-container">
        <FreePricing />
        <BusinessModel />
      </div>
      <div className="pricing-book-a-call">
        <BookACall header="Get In Touch" />
        {!isMobile && (
          <div className="pricing-book-a-call__slogan">
            <div>We do what others can&apos;t.</div>
          </div>
        )}
      </div>
    </>
  );
};

export default Pricing;
