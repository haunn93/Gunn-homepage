import type { PageProps } from "gatsby";
import React from "react";
import { Helmet } from "react-helmet";
import BeABroker from "../features/home-page/be-a-broker";
import Devices from "../features/home-page/devices";
import GunnAdvantage from "../features/home-page/gunn-advangate";
import GunnContact from "../features/home-page/gunn-contact";
import GunnFeatures from "../features/home-page/gunn-features";

const IndexPage: React.FC<PageProps> = () => (
  <>
    <Helmet defaultTitle="Gunn" />
    <BeABroker />
    <GunnAdvantage />
    <GunnFeatures />
    <Devices />
    <GunnContact />
  </>
);

export default IndexPage;
