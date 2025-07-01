import { navigate } from "gatsby";
import React, { useEffect, useState } from "react";
import { GunnFeatureImage } from "../../../assets/images";
import CustomButton from "../../../components/custom-button";
import LaunchDemoButton from "../../../components/launch-demo-button";
import { SignupButtonOutline } from "../../../components/signup-button";
import { useIsMobile } from "../../../hooks/common.hooks";
import DollarIcon from "../../../assets/svg-components/DollarIcon";
import Checkbox from "../../../assets/svg-components/Checkbox";
import "./gunn-pricing.scss";

const onSubmit = async (id, name) => {
  window.location.href = `${process.env.GATSBY_BACKOFFICE_PAGE}/signup/${id}/${name}`;
};

const PlanCard = ({ plan, isSelected }) => (
  <div className={`pricing-card ${isSelected ? "selected" : ""}`}>
    <div className="title">{plan.name}</div>
    <div className="price">
      <DollarIcon />
      {plan.price} <span>Per Company Per {plan.interval}</span>
    </div>
    <div className="sub-price">${plan.sub_price} Per Additional Broker</div>
    <button
      className="upgrade-button"
      type="submit"
      disabled={isSelected}
      onClick={() => onSubmit(plan.code, plan.name)}
    >
      {isSelected ? "Selected" : "Signup"}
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

const GunnPricing = () => {
  const isMobile = useIsMobile();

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
    <div>
      <div className="gunn-pricing-content__header">
        Small Investment,{" "}
        <span className="gunn-pricing-content__underlined-text">
          Big Returns
        </span>
      </div>
      <div className="gunn-pricing-content__subHeadline">
        Never have you been able to cut costs and grow your business with such
        little investment.
      </div>
      <div className="pricing-container">
        {data.length > 0 ? (
          data.map((plan: any) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isSelected={plan.id === 1}
              // onSelect={() => onSubmit(plan.id)}
            />
          ))
        ) : (
          <p>hi</p>
        )}
      </div>
    </div>
  );
};

export default GunnPricing;
