import React from "react";
import { AllDevices, AllDevicesImage } from "../../../assets/images";
import LaunchDemoButton from "../../../components/launch-demo-button";
import { useIsMobile } from "../../../hooks/common.hooks";
import "./devices.scss";

const Devices = () => {
  const isMobile = useIsMobile();
  return (
    <div className="devices-section">
      <div className="devices-section__image">
        <img src={AllDevicesImage} alt="" />
      </div>
      <div className="devices-section__device-list">
        Desktop<span>,</span>iPad<span>,</span> Native IOS
        <span className="and-symbol">&</span>
        Android
        <span>.</span>
      </div>
      <div className="devices-section__slogan">
        <div>
          Make your clients a Gunn<span>.</span> with their money <br />
          and service them like never before!
        </div>
        {!isMobile && <LaunchDemoButton />}
      </div>
    </div>
  );
};

export default Devices;
