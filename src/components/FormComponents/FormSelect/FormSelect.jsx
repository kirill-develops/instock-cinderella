import { FormError } from "../";
import "./FormSelect.scss";

const FormSelect = ({
   label,
   name,
   value,
   onChange,
   isLoading,
   isSubmitting,
   isValid,
   errorMessage,
   loadingLabel = "Loading...",
   placeholder = "Please select",
   children,
}) => {
   const selectClassName = [
      "form-select__dropdown",
      isValid === false ? "form-select__dropdown--error" : "",
   ]
      .filter(Boolean)
      .join(" ");

   return (
      <div className="form-select">
         <label className="form-select__label">{label}</label>
         <select
            name={name}
            value={value ?? ""}
            onChange={onChange}
            disabled={isLoading || isSubmitting}
            className={selectClassName}
         >
            {isLoading ? (
               <option value="">{loadingLabel}</option>
            ) : (
               <>
                  <option
                     value=""
                     disabled
                  >
                     {placeholder}
                  </option>
                  {children}
               </>
            )}
         </select>
         <FormError
            name={name}
            isValid={isValid}
            errorMessage={errorMessage}
         />
      </div>
   );
};

export default FormSelect;
