import React from "react";
import { useBackofficeURL } from "../hooks/common.hooks";
import CustomButton from "./custom-button";

const handleNavigateSignupPage = (url: string) => {
  window.location.href = `${url}/signup`;
};

const SignupButtonOutline = () => {
  const backOfficeURL = useBackofficeURL();
  return (
    <CustomButton
      title="Signup"
      outline
      onClick={() => handleNavigateSignupPage(backOfficeURL)}
    />
  );
};

const SignupButton = () => {
  const backOfficeURL = useBackofficeURL();
  return (
    <CustomButton
      title="Signup"
      onClick={() => handleNavigateSignupPage(backOfficeURL)}
    />
  );
};

export default SignupButton;
export { SignupButtonOutline };
