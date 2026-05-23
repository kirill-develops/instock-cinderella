import { INVENTORY_STATUS } from "constants/inventory";
import { hasMinLength, isBlank } from "./formUtils";

const getInventoryFormValues = (source) => {
   return {
      warehouseName: source.warehouseName || source.warehouse || "",
      itemName: source.itemName,
      description: source.description,
      category: source.category,
      status: source.status,
      quantity: source.quantity,
   };
};

const getQuantityForStatus = (status, quantity) => {
   if (status === "Out of Stock") {
      return 0;
   }

   const parsedQuantity = Number(quantity);
   if (Number.isNaN(parsedQuantity) || parsedQuantity < 0) {
      return 0;
   }

   return parsedQuantity;
};

const isQuantityValidForStatus = (status, quantity) => {
   if (status === INVENTORY_STATUS.OUT_OF_STOCK) {
      return true;
   }

   if (isBlank(quantity)) {
      return false;
   }

   const parsedQuantity = Number(quantity);
   return !Number.isNaN(parsedQuantity) && parsedQuantity >= 0;
};

export const getInventoryPayload = (source) => {
   const values = getInventoryFormValues(source);

   return {
      warehouseName: values.warehouseName,
      itemName: values.itemName,
      description: values.description,
      category: values.category,
      status: values.status,
      quantity: getQuantityForStatus(values.status, values.quantity),
   };
};

export const getInventoryFieldValidity = (source) => {
   const values = getInventoryFormValues(source);

   return {
      warehouseName: !isBlank(values.warehouseName),
      itemName: hasMinLength(values.itemName, 1),
      description: hasMinLength(values.description, 10),
      category: !isBlank(values.category),
      status: !isBlank(values.status),
      quantity: isQuantityValidForStatus(values.status, values.quantity),
   };
};
