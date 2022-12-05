import React from "react";
import type { HeadFC, PageProps } from "gatsby";
import BeABroker from "../features/home-page/be-a-broker";
import GunnAdvantage from "../features/home-page/gunn-advangate";
import GunnFeatures from "../features/home-page/gunn-features";
import Devices from "../features/home-page/devices";
import GunnContact from "../features/home-page/gunn-contact";

const IndexPage: React.FC<PageProps> = () => (
  <>
    <BeABroker />
    <GunnAdvantage />
    <GunnFeatures />
    <Devices />
    <GunnContact />
  </>
);

export default IndexPage;

export const Head: HeadFC = () => <title>Gunn</title>;
