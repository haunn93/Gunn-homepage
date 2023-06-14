import classNames from "classnames";
import React, { MouseEventHandler } from "react";
import "./custom-button.scss";

type CustomButtonProps = {
  title: string;
  icon?: string | React.ReactNode;
  outline?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  disabled?: boolean;
};

const CustomButton = ({
  title,
  icon,
  outline,
  onClick,
  disabled,
}: CustomButtonProps) => (
  <button
    type="button"
    className={classNames("custom-button", { outline: Boolean(outline) })}
    onClick={onClick}
    disabled={disabled}
  >
    {title}
    {icon && typeof icon === "string" ? <img src={icon} alt="" /> : icon}
  </button>
);

export default CustomButton;
