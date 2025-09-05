import React, { useEffect, useState } from "react";
import { useBackofficeURL } from "../../hooks/common.hooks";
import "./pricing-container.scss";
import PlanCard from "./plan-card";

const PricingContainer = () => {
  const backOfficeURL = useBackofficeURL();
  const signupPage = `${backOfficeURL}/signup`;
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
            console.log("🚀 ~ fetchData ~ plan:", plan);
            const properties = plan?.charges?.[0]?.properties;
            let rawSubPrice = properties?.amount;
            if (properties?.graduated_ranges?.length > 0) {
              const graduatedRanges = properties?.graduated_ranges;
              const lastRange = graduatedRanges[graduatedRanges.length - 1];
              rawSubPrice = Number(lastRange?.per_unit_amount) || 0;
            }

            const planDetailsText = (
              plan.description.match(
                /<planDetails>([\s\S]*?)<\/planDetails>/i
              )?.[1] ?? ""
            ).trim();
            const descriptionText = (
              plan.description.match(
                /<description>([\s\S]*?)<\/description>/i
              )?.[1] ?? ""
            ).trim();

            const planDetails = planDetailsText
              .split(";")
              .map((s) => s.trim())
              .filter(Boolean);
            const description =
              !planDetailsText && !descriptionText
                ? plan.description
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean)
                : descriptionText
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean);

            return {
              id: plan.lago_id,
              name: plan.name,
              code: plan.code,
              external_id: plan.lago_id,
              price: formatPrice(plan.amount_cents),
              interval: getIntervalLabel(plan.interval),
              planDetails,
              features: description.map((des) => ({
                description: des,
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
            <span className="header-title__headline--highlighted">
              We Are Trialing Something Crazy!
            </span>
            <span className="header-title__headline--decorative">5X</span>
          </div>
        </div>
      </div>
      <div className="product-profits__subHeadline">
        We are trying a new business model that gives you the best tech <br />
        and experience for your clients, without costing you a cent.
      </div>
      <div className="pricing-container">
        {data.length > 0 ? (
          data.map((plan: any, index: number) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              isSelected={plan.id === 1}
              onSubmit={() => handleNavigateSignupPage(plan.code, plan.name)}
              planIndex={index}
            />
          ))
        ) : (
          <div className="spinner" />
        )}
      </div>
    </div>
  );
};

export default PricingContainer;
