import FormError from "../FormError/FormError";
import "./FormField.scss";

const FormField = ({
   label,
   name,
   type = "text",
   value,
   onChange,
   isValid,
   errorMessage,
   ...rest
}) => (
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
         value={value}
         onChange={onChange}
         aria-invalid={isValid === false}
         aria-describedby={isValid === false ? `${name}-error` : undefined}
         className={`form-field__field${isValid === false ? " form-field__field--error" : ""}`}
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

export default FormField;
