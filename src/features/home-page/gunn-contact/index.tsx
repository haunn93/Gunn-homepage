import React from "react";
import { ClintPhoto } from "../../../assets/images";
import BookACall from "../../../components/book-a-call-component";
import "./gunn-contact.scss";

const GunnContact = () => (
  <div className="gunn-contact">
    <BookACall header="Say G'Day" />
    <div className="gunn-contact-slogan">
      <div className="gunn-contact-slogan__wrapper">
        <div className="gunn-contact-slogan__container">
          <div className="gunn-contact-slogan__title">
            Ready When You Are<span>.</span>
          </div>
          <div className="gunn-contact-slogan__image">
            <img src={ClintPhoto} alt="" />
          </div>
          <div className="gunn-contact-slogan__slogan">
            <div>We do what others can&apos;t.</div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default GunnContact;
