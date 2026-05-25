import React from "react";
import { Link } from "react-router-dom";
import ArrowBack from "assets/icons/arrow_back-24px.svg";
import EditIco from "assets/icons/edit-24px-white.svg";
import "./PageHeadline.scss";

const PageHeadline = ({
   title,
   titlePrefix = "",
   onBack,
   editRoute,
   isLoading = false,
}) => (
   <div className="page-header">
      <button
         type="button"
         className="page-header__back-btn"
         onClick={onBack}
         aria-label="Go back"
      >
         <img
            src={ArrowBack}
            alt=""
            aria-hidden="true"
         />
      </button>
      <h1 className={`page-header__title`}>
         {titlePrefix}
         <span
            className={`page-header__title${isLoading ? " page-header__title--loading" : ""}`}
         >
            {isLoading ? "Loading..." : title}
         </span>
      </h1>
      {editRoute && (
         <Link
            to={editRoute}
            aria-disabled={isLoading}
            onClick={isLoading ? (e) => e.preventDefault() : undefined}
            aria-label={`Edit ${title}`}
            className={`page-header__edit-btn${isLoading ? " page-header__edit-btn--disabled" : ""}`}
         >
            <img
               src={EditIco}
               alt=""
               className="page-header__edit-icon"
               aria-hidden="true"
            />
            <span className="page-header__edit-label">Edit</span>
         </Link>
      )}
   </div>
);

export default PageHeadline;
