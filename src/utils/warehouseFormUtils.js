import validator from "validator";
import { hasMinLength, isBlank } from "./formUtils";

const getWarehouseFields = (source) => ({
   name: source.name,
   address: source.address,
   city: source.city,
   country: source.country,
   contactName: source.contactName,
   position: source.position,
   phone: source.phone,
   email: source.email,
});

export const getWarehousePayload = (source) => getWarehouseFields(source);

const normalizePhone = (phone) => String(phone).replace(/[\s\-().+]/g, "");

export const getWarehouseFieldValidity = (source) => {
   const values = getWarehouseFields(source);

   return {
      name: hasMinLength(values.name, 3),
      address: hasMinLength(values.address, 5),
      city: hasMinLength(values.city, 5),
      country: hasMinLength(values.country, 3),
      contactName: hasMinLength(values.contactName, 5),
      position: hasMinLength(values.position, 5),
      phone:
         !isBlank(values.phone) &&
         validator.isMobilePhone(normalizePhone(values.phone)),
      email: !isBlank(values.email) && validator.isEmail(String(values.email)),
   };
};
