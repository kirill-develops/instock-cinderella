export const ROUTES = {
   INVENTORY: {
      LIST: "/inventory",
      DETAIL: (id) => `/inventory/${id}`,
      ADD: "/inventory/add",
      EDIT: (id) => `/inventory/${id}/edit`,
   },
   WAREHOUSES: {
      LIST: "/warehouses",
      DETAIL: (id) => `/warehouses/${id}`,
      ADD: "/warehouses/add",
      EDIT: (id) => `/warehouses/${id}/edit`,
   },
};
