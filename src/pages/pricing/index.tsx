import classNames from "classnames";
import React, { ReactNode } from "react";
import { CheckIcon, DollarSign } from "../../assets/images";
import "./pricing.scss";
import CustomButton from "../../components/custom-button";
import { useBackofficeURL } from "../../hooks/common.hooks";

const PricingItemHeader = ({
  header,
  price,
  description,
  isFree = false,
}: {
  header: string;
  price: string;
  description: string;
  isFree?: boolean;
}) => (
  <div className="pricing-price-content">
    <div className="pricing-price-content__header">{header}</div>
    <div
      className={classNames("pricing-price-content__price", {
        highlights: !isFree,
      })}
    >
      {!isFree && (
        <div className="pricing-price-content__dollar-sign">
          <img src={DollarSign} alt="" />
        </div>
      )}
      {price}
    </div>
    <div className="pricing-price-content__description">{description}</div>
  </div>
);

const PricingItem = ({
  title,
  children,
  disabled = false,
}: {
  title: ReactNode;
  children: ReactNode;
  disabled?: boolean;
}) => (
  <div className="pricing-item">
    <div className="pricing-item__title">{title}</div>
    <div className={classNames("pricing-item__content", { disabled })}>
      {children}
    </div>
  </div>
);
const PricingFeature = ({ content }) => (
  <div className="pricing-feature">
    <img src={CheckIcon} alt="" className="pricing-feature__icon" />
    <div className="pricing-feature__content">{content}</div>
  </div>
);

const Pricing = () => {
  const backOfficeURL = useBackofficeURL();
  const signupPage = `${backOfficeURL}/signup`;
  const handleNavigateSignupPage = () => {
    window.location.href = signupPage;
  };
  return (
    <div className="pricing-container">
      <PricingItem
        title={
          <>
            Pay as <br /> you go
          </>
        }
      >
        <PricingItemHeader
          header="Starting from"
          price="0.50c"
          description="Simple way to get started With no upfront cost!"
        />
        <div className="pricing-feature-container">
          <PricingFeature content="$0 Signup Fee" />
          <PricingFeature content="Pay for only active users" />
          <PricingFeature content="Free Website (optional)" />
          <PricingFeature content="Instant white labelling" />
          <PricingFeature content="Starting from $0.50c per month " />
        </div>
        <CustomButton title="Signup" onClick={handleNavigateSignupPage} />
      </PricingItem>
      <PricingItem
        title={
          <>
            Partner with <br /> lenders
          </>
        }
        disabled
      >
        <PricingItemHeader
          header="Everything"
          price="Free"
          description="Everything with pay as you go Plus+"
          isFree
        />
        <div className="pricing-feature-container">
          <PricingFeature content="$0 cost for you and your client" />
          <PricingFeature content="Refinance opportunities" />
          <PricingFeature content="Free access to marketing material" />
          <PricingFeature content="Scale without bill shock" />
        </div>
        <CustomButton title="Coming Soon" outline disabled />
      </PricingItem>
    </div>
  );
};

export default Pricing;
