import React from "react";
import "./product-profit.scss";
import {
  DigitalFactFindIcon,
  GunnFeatureImage,
  WebsiteIcon,
  BankIcon,
  IncomeIcon,
  LoanBookIcon,
  PropertyIcon,
  ReferralIcon,
  ReportIcon,
  TagIcon,
  WealthView,
  RocketIcon,
  RocketWhiteIcon,
} from "../../../assets/images";
import { useBackofficeURL } from "../../../hooks/common.hooks";
// Product profits section
// Hero image
// Profit container
// -> Profit container headline
// -> Profit container subheadline
// -> Profit container items
// -> Profit container CTA button

// Reinforcement section
const productProfitItems = [
  {
    title: "Website Templates",
    icon: WebsiteIcon,
    description: "Simple and clean, lighting fast websites.",
  },
  {
    title: "Digital Fact find",
    icon: DigitalFactFindIcon,
    description: "A seamless, high converting fact find and loan application.",
  },
  {
    title: "Client Referral Feature",
    icon: ReferralIcon,
    description:
      "Put word of mouth on steroids with our inbuilt referral feature.",
  },
  {
    title: "Loan Book Management",
    icon: LoanBookIcon,
    description: "Identify at risk clients and service them before churn.",
  },
  {
    title: "Automated Client Reports",
    icon: ReportIcon,
    description:
      "Automated smart money reports sent to your client with your brand.",
  },
  {
    title: "Income & Expenses",
    icon: IncomeIcon,
    description: "Gain insights into clients expenses and income.",
  },
  {
    title: "White Label Referrals",
    icon: TagIcon,
    description: "Provide a white label solution to your referral network.",
  },
  {
    title: "Run Instant Scenarios",
    icon: BankIcon,
    description:
      "Run client scenarios on the fly with live data, no more payslips!",
  },
  {
    title: "Property Tracking",
    icon: PropertyIcon,
    description: "Track clients property performance and cashflow position.",
  },
  {
    title: "Whole Wealth View",
    icon: WealthView,
    description: "Have a complete view of your clients wealth.",
  },
];
type ProductProfitItemProps = {
  title: string;
  icon: string;
  description: string;
};

const ProductProfitItem = ({
  title,
  icon,
  description,
}: ProductProfitItemProps) => (
  <div className="product-profits-item__container">
    <div className="product-profits-item__icon">
      <img src={icon} alt={title} />
    </div>
    <div className="product-profits-item__text-container">
      <div className="product-profits-item__title">{title}</div>
      <div className="product-profits-item__description">{description}</div>
    </div>
  </div>
);

const ProductProfitSection = () => {
  const handleNavigateSignupPage = (url: string) => {
    window.location.href = `${url}/signup`;
  };
  const backOfficeURL = useBackofficeURL();
  return (
    <div className="product-profits-section">
      <div className="product-profits-hero-image-container">
        <div className="product-profits-hero-image">
          <img src={GunnFeatureImage} alt="" />
        </div>
        <div className="product-profits-hero-image__headline">
          Setup in minutes, maintain your clients for life!
        </div>
      </div>
      <div className="product-profits-content-container">
        <div className="product-profits-headline-container">
          <div className="product-profits__headline">
            Small investment
            <span className="product-profits__headline--highlighted">
              , Big Returns
            </span>
            <span className="product-profits__headline--decorative">5X</span>
          </div>
          <div className="product-profits__subHeadline">
            Grow your brokerage, with less effort, whilst turnings your clients
            into raving fans.
          </div>
        </div>
        <div className="product-profits-wrapper">
          <div className="product-profits-container">
            {productProfitItems.map((item) => (
              <ProductProfitItem
                key={item.title}
                title={item.title}
                icon={item.icon}
                description={item.description}
              />
            ))}
          </div>
        </div>
        <div
          className="product-profits-cta-button"
          onClick={() => handleNavigateSignupPage(backOfficeURL)}
        >
          Push for takeoff
          <img src={RocketWhiteIcon} alt="push-for-takeoff" />
        </div>
      </div>
    </div>
  );
};

export default ProductProfitSection;
