import React from "react";
import RocketIcon from "../assets/svg-components/rocket";
import { useDemoPageURL } from "../hooks/common.hooks";
import CustomButton from "./custom-button";

const handleLaunchDemo = (url) => {
  window.location.href = url;
};

const LaunchDemoButtonOutline = () => {
  const demoPageURL = useDemoPageURL();
  return (
    <CustomButton
      title="Launch Demo"
      icon={<RocketIcon />}
      outline
      onClick={() => handleLaunchDemo(demoPageURL)}
    />
  );
};

const LaunchDemoButton = () => {
  const demoPageURL = useDemoPageURL();
  console.log(
    "🚀 ~ file: launch-demo-button.tsx:24 ~ LaunchDemoButton ~ demoPageURL:",
    demoPageURL
  );
  return (
    <CustomButton
      title="Launch Demo"
      icon={<RocketIcon />}
      onClick={() => handleLaunchDemo(demoPageURL)}
    />
  );
};

export default LaunchDemoButton;
export { LaunchDemoButtonOutline };
