import React from "react";
import errorIcon from "../../assets/icons/error-24px.svg";
import "./PageError.scss";

export default function PageError({ apiError }) {
   if (!apiError) return null;

   return (
      <div
         className="page-error"
         role="alert"
         aria-live="assertive"
      >
         <img
            className="page-error__icon"
            src={errorIcon}
            alt=""
            aria-hidden="true"
         />
         <p className="page-error__text">{apiError}</p>
      </div>
   );
}
