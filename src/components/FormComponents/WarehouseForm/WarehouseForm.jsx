import React, { useCallback, useMemo } from "react";
import "./WarehouseForm.scss";
import PageHeadline from "components/PageHeadline/PageHeadline";
import PageError from "components/PageError/PageError";
import { FormField } from "../";
import { CONTACT_FIELDS, WAREHOUSE_FIELDS } from "constants";

const WarehouseForm = ({
   title,
   titlePrefix,
   submitLabel = "Save",
   apiError,
   isSubmitting,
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
   isLoading,
   variant = "add",
}) => {
   const errors = useMemo(() => formErrors ?? {}, [formErrors]);

   const values = useMemo(
      () => ({
         name,
         address,
         city,
         country,
         contactName,
         position,
         phone,
         email,
      }),
      [name, address, city, country, contactName, position, phone, email],
   );

   const renderFields = useCallback(
      (fields) =>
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
               isLoading={isLoading}
               isSubmitting={isSubmitting}
            />
         )),
      [errors, onChange, values, isLoading, isSubmitting],
   );

   const ctaLabelClassName = [
      "warehouse-form__save-button",
      variant === "add" ? "warehouse-form__save-button-add" : "",
      isSubmitting || isLoading ? "warehouse-form__save-button--disabled" : "",
   ]
      .filter(Boolean)
      .join(" ");

   return (
      <>
         <PageHeadline
            titlePrefix={titlePrefix}
            title={title}
            onBack={onBack}
            isLoading={isLoading && variant === "edit"}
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
                  disabled={isSubmitting || isLoading}
                  aria-disabled={isSubmitting || isLoading}
                  className={ctaLabelClassName}
               >
                  {isSubmitting ? "Saving..." : submitLabel}
               </button>
            </div>
         </form>
      </>
   );
};

export default WarehouseForm;
