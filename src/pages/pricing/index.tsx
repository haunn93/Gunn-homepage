import classNames from "classnames";
import React, { ReactNode, useEffect, useState } from "react";
import { CheckIcon, DollarSign } from "../../assets/images";
import "../signup/signup.scss";
import CustomButton from "../../components/custom-button";
import { useBackofficeURL } from "../../hooks/common.hooks";
import DollarIcon from "../../assets/svg-components/DollarIcon";
import Checkbox from "../../assets/svg-components/Checkbox";

const PlanCard = ({ plan, isSelected, onSubmit, index }) => {
  const priceDescription =
    plan.price === "0" ? (
      <>
        {plan.price}
        <span>Free for the companies</span>
      </>
    ) : (
      <>
        {plan.price} <span>Per Company Per {plan.interval}</span>
      </>
    );

  const subPriceDescription =
    plan.sub_price === "0" ? (
      <span>No credit required</span>
    ) : (
      <>
        {plan.sub_price} <span>Per Additional Broker</span>
      </>
    );
  const defaultActionButtonText =
    plan.price === "0" ? "Get Started" : "Upgrade";
  const actionButtonText = isSelected ? "Selected" : defaultActionButtonText;
  return (
    <div className={`pricing-card ${isSelected ? "selected" : ""}`}>
      <div className="title">{plan.name}</div>
      <div className="price">
        <DollarIcon />
        {priceDescription}
      </div>
      <div className="sub-price">{subPriceDescription}</div>
      <button
        className={`upgrade-button plan-${index + 1}`} // plan-index is used for GTM event tracking, please do not change
        type="submit"
        disabled={isSelected}
        onClick={onSubmit}
      >
        {actionButtonText}
      </button>
      <div className="features">
        <div className="feature-title">{plan.features[0].description}</div>
        <ul>
          {plan.features.slice(1).map(
            (feature) =>
              feature.description !== "" && (
                <li key={feature}>
                  <Checkbox />
                  {feature.description}
                </li>
              )
          )}
        </ul>
      </div>
    </div>
  );
};

const Pricing = () => {
  const backOfficeURL = useBackofficeURL();
  const signupPage = `${backOfficeURL}/signup`;
  console.log("🚀 ~ Pricing ~ signupPage:", signupPage);
  const handleNavigateSignupPage = (id, name) => {
    window.location.href = `${signupPage}/${id}`;
  };

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const formatPrice = (cents) =>
    new Intl.NumberFormat("en-US").format(cents / 100);

  const getIntervalLabel = (interval) => {
    const labels = {
      weekly: "Week",
      monthly: "Month",
      yearly: "Year",
    };
    return labels[interval] || "";
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `${process.env.GATSBY_API_URL}/api/billing/public_plans`
        );
        if (!response.ok) throw new Error("Failed to fetch data");

        const result = await response.json();

        const transformedPlans =
          result?.map((plan) => {
            const properties = plan?.charges?.[0]?.properties;
            let rawSubPrice = properties?.amount;
            if (properties?.graduated_ranges?.length > 0) {
              const graduatedRanges = properties?.graduated_ranges;
              const lastRange = graduatedRanges[graduatedRanges.length - 1];
              rawSubPrice = Number(lastRange?.per_unit_amount) || 0;
            }
            return {
              id: plan.lago_id,
              name: plan.name,
              code: plan.code,
              external_id: plan.lago_id,
              price: formatPrice(plan.amount_cents),
              interval: getIntervalLabel(plan.interval),
              features: (plan.description || "")
                .split(",")
                .map((description) => ({
                  description,
                })),
              taxes: plan.taxes,
              sub_price: formatPrice(rawSubPrice * 100),
            };
          }) || [];

        setData(transformedPlans);
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="gunn-pricing-content">
      <div className="pricing-header-title-content-container">
        <div className="header-title-headline-container">
          <div className="header-title__headline">
            Small investment
            <span className="header-title__headline--highlighted">
              , Big Returns
            </span>
            <span className="header-title__headline--decorative">5X</span>
          </div>
        </div>
      </div>
      <div className="product-profits__subHeadline">
        Never have you been able to cut costs and grow your business with such
        little investment.
      </div>
      <div className="pricing-container">
        {data.length > 0 ? (
          data.map((plan: any, index: number) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isSelected={plan.id === 1}
              onSubmit={() => handleNavigateSignupPage(plan.code, plan.name)}
              index={index}
            />
          ))
        ) : (
          <div className="spinner" />
        )}
      </div>
    </div>
  );
};

export default Pricing;
