import { FormError } from "../";
import "./FormField.scss";

const FormField = ({
   label,
   name,
   type = "text",
   value,
   onChange,
   isValid,
   errorMessage,
   isLoading,
   isSubmitting,
   ...rest
}) => {
   const fieldClassName = [
      "form-field__field",
      isValid === false ? "form-field__field--error" : "",
      isLoading ? "form-field__field--loading" : "",
   ]
      .filter(Boolean)
      .join(" ");

   return (
      <div className="form-field">
         <label
            className="form-field__input-label"
            htmlFor={name}
         >
            {label}
         </label>
         <input
            id={name}
            type={type}
            name={name}
            autoComplete="off"
            value={value ?? ""}
            onChange={onChange}
            disabled={isLoading || isSubmitting}
            placeholder={isLoading ? "Loading..." : undefined}
            aria-invalid={isValid === false}
            aria-describedby={isValid === false ? `${name}-error` : undefined}
            className={fieldClassName}
            {...rest}
         />
         {isValid === false && (
            <FormError
               name={name}
               isValid={isValid}
               errorMessage={errorMessage}
            />
         )}
      </div>
   );
};

export default FormField;
