import React from "react";

import { GUNN_FEATURES } from "../../commons/enum";
import GunnFeatureItem from "../../components/gunn-feature-item";

const renderGunnFeatureItem = () =>
  GUNN_FEATURES.map(({ icon, title, content }) => (
    <GunnFeatureItem key={title} icon={icon} title={title} content={content} />
  ));

const Features = () => (
  <div>
    <div>Features that will blow your mind.</div>
    <div>{renderGunnFeatureItem()}</div>
  </div>
);

export default Features;
