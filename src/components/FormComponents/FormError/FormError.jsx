import React from "react";
import errorIcon from "assets/icons/error-24px.svg";
import "./FormError.scss";

const FormError = ({ isValid, errorMessage, name }) =>
   isValid === false && (
      <div
         className="form-error"
         id={`${name}-error`}
         role="alert"
         aria-live="polite"
      >
         <img
            className="form-error__icon"
            src={errorIcon}
            alt=""
            aria-hidden="true"
         />
         <p className="form-error__text">{errorMessage}</p>
      </div>
   );

export default FormError;
