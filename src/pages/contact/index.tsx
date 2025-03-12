import React, { useEffect } from "react";
import { getCalApi } from "@calcom/embed-react";

import {
  CalendarIcon,
  ClintOnAppDesktop,
  HandPhoneIcon,
  MailIcon,
} from "../../assets/images";
import "./contact.scss";

const dataCalLink = "clint-howen-a1nwdi/intro";
const dataCalConfig = '{ layout: "month_view" }';
const dataCalNamespace = "intro";

const Contact = () => {
  useEffect(() => {
    // Initialize CalCom
    (async () => {
      const cal = await getCalApi({ namespace: "intro" });
      cal("ui", {
        layout: "month_view",
        hideEventTypeDetails: false,
      });
    })();
  }, []);

  return (
    <div className="contact">
      <div className="contact-info">
        <div className="contact-info__container">
          <div className="contact-info__header">
            Find out how we can modernise your business <span>now,</span> and
            into the <span>future.</span>
          </div>
          <div className="contact-info__item-container">
            <div className="contact-info__item-wrapper">
              <div className="contact-info__item">
                <img src={HandPhoneIcon} alt="" />
                <div>0416 338 438</div>
              </div>
              <div
                className="contact-info__item contact-info__item--has-pointer"
                data-cal-link={dataCalLink}
                data-cal-config={dataCalConfig}
                data-cal-namespace={dataCalNamespace}
              >
                <img src={CalendarIcon} alt="" />
                <div>Book call back</div>
              </div>
              <div className="contact-info__item">
                <img src={MailIcon} alt="" />
                <div>clint@wealthx.au</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="contact-image">
        <img src={ClintOnAppDesktop} alt="" />
      </div>
    </div>
  );
};

export default Contact;
