import React from "react";
import BookACall from "../../components/book-a-call-component";
import BusinessModel from "../../features/pricing/business-model";
import FreePricing from "../../features/pricing/free-pricing";
import "./pricing.scss";

const Pricing = () => (
  <div className="pricing-container">
    <FreePricing />
    <BusinessModel />
    <div className="pricing-book-a-call">
      <BookACall header="Get In Touch" />
      <div className="gunn-contact-slogan__slogan">
        <div>We do what others can&apos;t.</div>
      </div>
    </div>
  </div>
);

export default Pricing;
