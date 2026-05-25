import { FormError } from "../";
import "./FormRadioGroup.scss";

const slugify = (str) => str.toLowerCase().replace(/\s+/g, "-");

const FormRadioGroup = ({
   label,
   name,
   value,
   options,
   onChange,
   isDisabled,
   isValid,
   errorMessage,
}) => (
   <div className="form-radio-group">
      <label className="form-radio-group__label">{label}</label>
      <div className="form-radio-group__options">
         {options.map((val) => {
            const id = `${name}-${slugify(val)}`;
            return (
               <div
                  key={val}
                  className="form-radio-group__option"
               >
                  <input
                     type="radio"
                     id={id}
                     name={name}
                     value={val}
                     checked={value === val}
                     onChange={onChange}
                     disabled={isDisabled}
                     className="form-radio-group__input"
                  />
                  <label
                     htmlFor={id}
                     className={`form-radio-group__input-label${isDisabled ? " form-radio-group__input-label--disabled" : ""}`}
                  >
                     {val}
                  </label>
               </div>
            );
         })}
      </div>
      <FormError
         name={name}
         isValid={isValid}
         errorMessage={errorMessage}
      />
   </div>
);

export default FormRadioGroup;
