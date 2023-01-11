import {
  BankIcon,
  IncomeIcon,
  LoanBookIcon,
  PropertyIcon,
  ReferralIcon,
  ReportIcon,
  TagIcon,
  WealthView,
} from "../assets/images";
import { GunnFeature } from "./types";

export const GUNN_FEATURES: GunnFeature[] = [
  {
    icon: ReferralIcon,
    title: "Client Referral",
    content: "Put word of mouth on steroids with our inbuilt referral feature.",
    featureContent: `Word of mouth is the key to every business and our client referral feature puts that on steroids. Clients can refer friends and family to you via the app or push out your own unique referral link via emails and socials.`,
  },
  {
    icon: LoanBookIcon,
    title: "Loan Book Management",
    content: "Identify at risk clients and service them before churn.",
    featureContent: `Managing your loan book effectively is more about when you contact your clients then if. With our back office management features and live data feeds, you get the timing right, more often. You can set your own contact triggers around LVR, Borrowing Capacity and Cash Deposits.`,
  },
  {
    icon: ReportIcon,
    title: "Automated Client Reports",
    content:
      "Automated smart money reports sent to your client with your brand.",
    featureContent: `Creating quality content for your clients can be time consuming and hard to stand out from the pack. “RBA have kept rates on hold”. Sound familiar? Using client data, you can send bespoke branded reports to your clients to keep your brand front of mind and help increase referral with your unique referral link.`,
  },
  {
    icon: IncomeIcon,
    title: "Income & Expenses",
    content: "Gain insights into clients expenses and income.",
    featureContent: `Your own branded income and expenses tracker to help your clients balance the budget and make their next property purchase. This feature not only helps you service clients now but into the future for future purchases.`,
  },
  {
    icon: TagIcon,
    title: "White Label Referrals",
    content: "Provide a white label solution to your referral network.",
    featureContent: `Create an eco-system of advisors around your clients and easily refer clients within your network. Clients can accept to share their data to anyone within the Gunn network. That means, no more cold handovers for you and a single source of truth.`,
  },
  {
    icon: BankIcon,
    title: "Run Instant Scenarios",
    content:
      "Run client scenarios on the fly with live data, no more payslips!",
    featureContent: `“How much can I borrow?” It’s one of the most common questions clients ask. Within our app, clients can see how much they can borrow on an ongoing basis and track activities towards any goals they have set. As an advisor, you get control to refine scenarios to maximize the accuracy of the result in a fast and seamless way.`,
  },
  {
    icon: PropertyIcon,
    title: "Property Tracking",
    content: "Track clients property performance, LVR and cashflow position.",
    featureContent: `As advisors, we are used to running desktop estimates for our clients properties but now property data stays up to date and is always on hand for that next scenario. Clients can keep track of their property value and you can activate LVR triggers to contact clients and find competitive loans.`,
  },
  {
    icon: WealthView,
    title: "Whole Wealth View",
    content: "Have a complete view of your clients wealth.",
    featureContent: `See the whole picture with Super, Property, Bank Accounts and Shares able to be linked within our app.`,
  },
];
