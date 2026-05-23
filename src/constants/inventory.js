// inventoryFormUtils.js — quantity validation
// InventoryFormBase.js — isInStock check
export const INVENTORY_STATUS = {
   IN_STOCK: "In Stock",
   OUT_OF_STOCK: "Out of Stock",
};

// InventoryForm.jsx
export const INVENTORY_CATEGORIES = [
   "Health",
   "Gear",
   "Accessories",
   "Apparel",
   "Electronics",
];

export const INVENTORY_STATUS_OPTIONS = [
   INVENTORY_STATUS.IN_STOCK,
   INVENTORY_STATUS.OUT_OF_STOCK,
];

// InventoryList.jsx
export const INVENTORY_HEADERS = [
   { name: "INVENTORY ITEM", flex: 1, key: "itemName" },
   { name: "CATEGORY", flex: 0.8, key: "category" },
   { name: "STATUS", flex: 0.9, key: "status" },
   { name: "QTY", flex: 0.6, key: "quantity" },
   { name: "WAREHOUSE", flex: 0.8, key: "warehouseName" },
   { name: "ACTIONS", flex: 0.5, key: "actions" },
];
