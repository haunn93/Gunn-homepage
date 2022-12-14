import classNames from "classnames";
import React, { MouseEventHandler } from "react";
import "./custom-button.scss";

type CustomButtonProps = {
  title: string;
  icon?: string | React.ReactNode;
  outline?: boolean;
  onClick?: MouseEventHandler<HTMLDivElement>;
};

const CustomButton = ({ title, icon, outline, onClick }: CustomButtonProps) => (
  <div
    className={classNames("custom-button", { outline: Boolean(outline) })}
    onClick={onClick}
  >
    {title}
    {icon && typeof icon === "string" ? <img src={icon} alt="" /> : icon}
  </div>
);

export default CustomButton;
