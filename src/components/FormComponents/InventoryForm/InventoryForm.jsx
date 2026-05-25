import React, { useMemo } from "react";
import "./InventoryForm.scss";
import PageHeadline from "components/PageHeadline/PageHeadline";
import PageError from "components/PageError/PageError";
import FormField from "components/FormComponents/FormField/FormField";
import {
   INVENTORY_CATEGORIES,
   INVENTORY_STATUS_OPTIONS,
   VALIDATION_MESSAGES,
} from "constants";
import { FormSelect, FormTextarea, FormRadioGroup } from "../";

const InventoryForm = ({
   title,
   titlePrefix,
   submitLabel,
   apiError,
   isLoading,
   isSubmitting,
   formErrors,
   itemName,
   description,
   category,
   status,
   warehouseName,
   quantity,
   warehouseArr,
   isInStock,
   onSubmit,
   onChange,
   onBack,
   variant = "add",
}) => {
   const error = formErrors ?? {};

   const isDisabled = useMemo(
      () => isSubmitting || isLoading,
      [isSubmitting, isLoading],
   );

   const fieldProps = { onChange, isLoading, isSubmitting };

   const ctaLabelClassName = [
      "inventory-form__save-button",
      variant === "add" ? "inventory-form__save-button-add" : "",
      isSubmitting || isLoading ? "inventory-form__save-button--disabled" : "",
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
            className="inventory-form__form"
            onSubmit={onSubmit}
         >
            <div className="inventory-form__card">
               <h3 className="inventory-form__section-title">Item Details</h3>

               <FormField
                  label="Item Name"
                  name="itemName"
                  type="text"
                  value={itemName}
                  isValid={error.itemName}
                  errorMessage={VALIDATION_MESSAGES.REQUIRED}
                  {...fieldProps}
               />

               <FormTextarea
                  label="Description"
                  name="description"
                  value={description}
                  isValid={error.description}
                  errorMessage={VALIDATION_MESSAGES.MIN_LENGTH(10)}
                  placeholder="Please enter item description"
                  {...fieldProps}
               />

               <FormSelect
                  label="Category"
                  name="category"
                  value={category}
                  isValid={error.category}
                  errorMessage={VALIDATION_MESSAGES.REQUIRED}
                  {...fieldProps}
               >
                  {INVENTORY_CATEGORIES.map((cat) => (
                     <option
                        key={cat}
                        value={cat}
                     >
                        {cat}
                     </option>
                  ))}
               </FormSelect>
            </div>

            <div className="inventory-form__card inventory-form__card--border">
               <h3 className="inventory-form__section-title">
                  Item Availability
               </h3>

               <FormRadioGroup
                  label="Status"
                  name="status"
                  value={status}
                  options={INVENTORY_STATUS_OPTIONS}
                  onChange={onChange}
                  isDisabled={isDisabled}
                  isValid={error.status}
                  errorMessage={VALIDATION_MESSAGES.REQUIRED}
               />

               {isInStock && (
                  <FormField
                     label="Quantity"
                     name="quantity"
                     type="number"
                     value={quantity}
                     isValid={error.quantity}
                     errorMessage={VALIDATION_MESSAGES.REQUIRED}
                     min={0}
                     {...fieldProps}
                  />
               )}

               <FormSelect
                  label="Warehouse"
                  name="warehouseName"
                  value={warehouseName}
                  isValid={error.warehouseName}
                  errorMessage={VALIDATION_MESSAGES.REQUIRED}
                  {...fieldProps}
               >
                  {(warehouseArr ?? []).map(({ id, name }) => (
                     <option
                        key={id}
                        value={name}
                     >
                        {name}
                     </option>
                  ))}
               </FormSelect>
            </div>

            <div className="inventory-form__buttons">
               <button
                  type="button"
                  className="inventory-form__cancel-button"
                  onClick={onBack}
               >
                  Cancel
               </button>
               <button
                  type="submit"
                  disabled={isDisabled}
                  aria-disabled={isDisabled}
                  className={ctaLabelClassName}
               >
                  {isSubmitting ? "Saving..." : submitLabel}
               </button>
            </div>
         </form>
      </>
   );
};

export default InventoryForm;
