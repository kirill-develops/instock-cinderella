// InventoryList.jsx
export const INVENTORY_HEADERS = [
   { name: "INVENTORY ITEM", flex: 1, key: "itemName" },
   { name: "CATEGORY", flex: 0.8, key: "category" },
   { name: "STATUS", flex: 0.9, key: "status" },
   { name: "QTY", flex: 0.6, key: "quantity" },
   { name: "WAREHOUSE", flex: 0.8, key: "warehouseName" },
   { name: "ACTIONS", flex: 0.5, key: "actions" },
];

// WarhouseDetail.jsx
export const WAREHOUSE_INVENTORY_HEADERS = [
   {
      name: "INVENTORY ITEM",
      flex: 1,
      key: "itemName",
   },
   {
      name: "CATEGORY",
      flex: 0.8,
      key: "category",
   },
   {
      name: "STATUS",
      flex: 0.9,
      key: "status",
   },
   {
      name: "QUANTITY",
      flex: 0.6,
      key: "quantity",
   },
   { name: "ACTIONS", flex: 0.5, key: "actions" },
];

// WarhouseList.jsx
export const WAREHOUSE_HEADERS = [
   { name: "WAREHOUSE", flex: 0.8, key: "name" },
   { name: "ADDRESS", flex: 1, key: "address" },
   { name: "CONTACT NAME", flex: 0.9, key: "contact.name" },
   { name: "CONTACT INFORMATION", flex: 1.1, key: "contact.email" },
   { name: "ACTIONS", flex: 0.5, key: "actions" },
];

// WarehouseForm.jsx
export const WAREHOUSE_FIELDS = [
   {
      label: "Warehouse Name",
      name: "name",
      type: "text",
      error: "This field is required",
   },
   {
      label: "Street Address",
      name: "address",
      type: "text",
      error: "This field is required",
   },
   {
      label: "City",
      name: "city",
      type: "text",
      error: "This field is required",
   },
   {
      label: "Country",
      name: "country",
      type: "text",
      error: "This field is required",
   },
];

export const CONTACT_FIELDS = [
   {
      label: "Contact Name",
      name: "contactName",
      type: "text",
      error: "This field is required",
   },
   {
      label: "Position",
      name: "position",
      type: "text",
      error: "This field is required",
   },
   {
      label: "Phone Number",
      name: "phone",
      type: "tel",
      error: "Please enter a valid phone number",
   },
   {
      label: "Email",
      name: "email",
      type: "email",
      error: "Please enter a valid email address",
   },
];
