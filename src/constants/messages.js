// constants/messages.js
export const VALIDATION_MESSAGES = {
   REQUIRED: "This field is required",
   MIN_LENGTH: (n) => `Minimum ${n} characters required`,
   PHONE: "Please enter a valid phone number",
   EMAIL: "Please enter a valid email address",
};

export const ERROR_MESSAGES = {
   FETCH: "Error fetching data. Please try again.",
   DELETE: "Error deleting item. Please try again.",
   SUBMIT: "Unable to submit form.",
   LOAD: "Unable to load data.",
   NOT_FOUND_ITEM: "Item not found.",
   NOT_FOUND_WAREHOUSE: "Warehouse not found.",
};
