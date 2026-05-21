import React from "react";
import "./WarehouseForm.scss";
import PageHeader from "../../PageHeader/PageHeader";
import PageError from "../../PageError/PageError";
import FormField from "../FormField/FormField";

const WAREHOUSE_FIELDS = [
   {
      label: "Warehouse Name",
      name: "name",
      type: "text",
      error: "This field is required",
   },
   {
      label: "Street Address",
      name: "address",
      type: "text",
      error: "This field is required",
   },
   {
      label: "City",
      name: "city",
      type: "text",
      error: "This field is required",
   },
   {
      label: "Country",
      name: "country",
      type: "text",
      error: "This field is required",
   },
];

const CONTACT_FIELDS = [
   {
      label: "Contact Name",
      name: "contactName",
      type: "text",
      error: "This field is required",
   },
   {
      label: "Position",
      name: "position",
      type: "text",
      error: "This field is required",
   },
   {
      label: "Phone Number",
      name: "phone",
      type: "tel",
      error: "Please enter a valid phone number",
   },
   {
      label: "Email",
      name: "email",
      type: "email",
      error: "Please enter a valid email address",
   },
];

const WarehouseForm = ({
   title,
   submitLabel = "Save",
   apiError,
   formErrors,
   name,
   address,
   city,
   country,
   contactName,
   position,
   phone,
   email,
   onSubmit,
   onChange,
   onBack,
}) => {
   const errors = formErrors ?? {};

   const values = {
      name,
      address,
      city,
      country,
      contactName,
      position,
      phone,
      email,
   };

   const renderFields = (fields) =>
      fields.map(({ label, name, type, error }) => (
         <FormField
            key={name}
            label={label}
            name={name}
            type={type}
            value={values[name]}
            onChange={onChange}
            isValid={errors[name]}
            errorMessage={error}
         />
      ));

   const ctaLabelClassName =
      submitLabel !== "Save"
         ? "warehouse-form__save-button warehouse-form__save-button-add"
         : "warehouse-form__save-button";

   return (
      <>
         <PageHeader
            title={title}
            onBack={onBack}
         />
         <PageError apiError={apiError} />
         <form
            onSubmit={onSubmit}
            className="warehouse-form__form"
         >
            <div className="warehouse-form__card">
               <h3 className="warehouse-form__section-title">
                  Warehouse Details
               </h3>
               {renderFields(WAREHOUSE_FIELDS)}
            </div>
            <div className="warehouse-form__card warehouse-form__card--border">
               <h3 className="warehouse-form__section-title">
                  Contact Details
               </h3>
               {renderFields(CONTACT_FIELDS)}
            </div>
            <div className="warehouse-form__buttons">
               <button
                  type="button"
                  className="warehouse-form__cancel-button"
                  onClick={onBack}
               >
                  Cancel
               </button>
               <button
                  type="submit"
                  className={ctaLabelClassName}
               >
                  {submitLabel}
               </button>
            </div>
         </form>
      </>
   );
};

export default WarehouseForm;
