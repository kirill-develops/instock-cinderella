import React from "react";
import "./InventoryForm.scss";
import PageHeadline from "components/PageHeadline/PageHeadline";
import PageError from "components/PageError/PageError";
import FormField from "components/FormComponents/FormField/FormField";
import FormError from "components/FormComponents/FormError/FormError";
import {
   INVENTORY_CATEGORIES,
   INVENTORY_STATUS_OPTIONS,
} from "constants/inventory";
import { VALIDATION_MESSAGES } from "constants/messages";

const slugify = (str) => str.toLowerCase().replace(/\s+/g, "-");

const InventoryForm = ({
   title,
   submitLabel,
   apiError,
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

   const ctaLabelClassName = `inventory-form__save-button${variant === "add" ? " inventory-form__save-button-add" : ""}`;

   return (
      <>
         <PageHeadline
            title={title}
            onBack={onBack}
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
                  onChange={onChange}
                  isValid={error.itemName}
                  errorMessage={VALIDATION_MESSAGES.REQUIRED}
               />

               <div className="inventory-form__field">
                  <label className="inventory-form__label">Description</label>
                  <textarea
                     name="description"
                     placeholder="Please enter item description"
                     autoComplete="off"
                     value={description}
                     onChange={onChange}
                     className={`inventory-form__description${
                        error.description === false
                           ? ` inventory-form__description--error`
                           : ""
                     }`}
                  />
                  <FormError
                     name={"description"}
                     isValid={error.description}
                     errorMessage={VALIDATION_MESSAGES.MIN_LENGTH(10)}
                  />
               </div>

               <div className="inventory-form__field">
                  <label className="inventory-form__label">Category</label>
                  <select
                     name="category"
                     value={category}
                     onChange={onChange}
                     className={`inventory-form__dropdown${
                        error.category === false
                           ? ` inventory-form__dropdown--error`
                           : ""
                     }`}
                  >
                     <option
                        value=""
                        disabled
                     >
                        Please select
                     </option>
                     {INVENTORY_CATEGORIES.map((cat) => (
                        <option
                           key={cat}
                           value={cat}
                        >
                           {cat}
                        </option>
                     ))}
                  </select>
                  <FormError
                     name={"category"}
                     isValid={error.category}
                     errorMessage={VALIDATION_MESSAGES.REQUIRED}
                  />
               </div>
            </div>

            <div className="inventory-form__card inventory-form__card--border">
               <h3 className="inventory-form__section-title">
                  Item Availability
               </h3>

               <div className="inventory-form__field">
                  <label className="inventory-form__label">Status</label>
                  <div className="inventory-form__radio-group">
                     {INVENTORY_STATUS_OPTIONS.map((val) => {
                        const id = `status-${slugify(val)}`;
                        return (
                           <div
                              key={val}
                              className="inventory-form__radio-option"
                           >
                              <input
                                 type="radio"
                                 id={id}
                                 name="status"
                                 value={val}
                                 checked={status === val}
                                 onChange={onChange}
                                 className="inventory-form__radio"
                              />
                              <label
                                 className="inventory-form__radio-label"
                                 htmlFor={val}
                              >
                                 {val}
                              </label>
                           </div>
                        );
                     })}
                  </div>
                  <FormError
                     name={"status"}
                     isValid={error.status}
                     errorMessage={VALIDATION_MESSAGES.REQUIRED}
                  />
               </div>

               {isInStock && (
                  <FormField
                     label="Quantity"
                     name="quantity"
                     type="number"
                     value={quantity}
                     onChange={onChange}
                     isValid={error.quantity}
                     errorMessage={VALIDATION_MESSAGES.REQUIRED}
                     min={0}
                  />
               )}

               <div className="inventory-form__field">
                  <label className="inventory-form__label">Warehouse</label>
                  <select
                     name="warehouseName"
                     value={warehouseName}
                     onChange={onChange}
                     className={`inventory-form__dropdown${
                        error.warehouseName === false
                           ? ` inventory-form__dropdown--error`
                           : ""
                     }`}
                  >
                     <option
                        value=""
                        disabled
                     >
                        Please select
                     </option>
                     {warehouseArr.map(({ id, name }) => (
                        <option
                           key={id}
                           value={name}
                        >
                           {name}
                        </option>
                     ))}
                  </select>
                  <FormError
                     name={"warehouseName"}
                     isValid={error.warehouseName}
                     errorMessage={VALIDATION_MESSAGES.REQUIRED}
                  />
               </div>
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
                  disabled={isSubmitting}
                  aria-disabled={isSubmitting}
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
