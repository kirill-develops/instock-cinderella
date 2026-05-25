import { FormError } from "../";
import "./FormTextarea.scss";

const FormTextarea = ({
   label,
   name,
   value,
   onChange,
   isLoading,
   isSubmitting,
   isValid,
   errorMessage,
   placeholder = "",
}) => {
   const textareaClassName = [
      "form-textarea__field",
      isValid === false ? "form-textarea__field--error" : "",
      isLoading ? "form-textarea__field--loading" : "",
   ]
      .filter(Boolean)
      .join(" ");

   return (
      <div className="form-textarea">
         <label
            className="form-textarea__label"
            htmlFor={name}
         >
            {label}
         </label>
         <textarea
            id={name}
            name={name}
            autoComplete="off"
            value={value ?? ""}
            onChange={onChange}
            disabled={isLoading || isSubmitting}
            placeholder={isLoading ? "Loading..." : placeholder}
            aria-invalid={isValid === false}
            aria-describedby={isValid === false ? `${name}-error` : undefined}
            className={textareaClassName}
         />
         <FormError
            name={name}
            isValid={isValid}
            errorMessage={errorMessage}
         />
      </div>
   );
};

export default FormTextarea;
