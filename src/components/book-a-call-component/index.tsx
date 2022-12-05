import React, { MouseEventHandler } from "react";
import "./book-a-call.scss";

type Props = {
  header: string;
};

type CustomButtonProps = {
  label: string;
  action: MouseEventHandler<HTMLDivElement>;
};

const CustomButton = ({ label, action }: CustomButtonProps) => (
  <div className="book-a-call-button" onClick={action}>
    {label}
  </div>
);

const BookACall = ({ header }: Props) => {
  const handleBookCallBack = () => {
    console.log("clicked");
  };
  return (
    <div className="book-a-call">
      <div className="book-a-call__container">
        <div className="book-a-call__wrapper">
          <div className="book-a-call__title">
            {header}
            <span>.</span>
          </div>
          <div className="book-a-call__phone-number">
            Call Now <span>0416 338 438</span>
          </div>
          <div className="book-a-call__button-container">
            <CustomButton label="Book Call Back" action={handleBookCallBack} />
            <CustomButton label="Signup" action={handleBookCallBack} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookACall;
