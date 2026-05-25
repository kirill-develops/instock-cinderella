import { ROUTES } from "constants/routes";

export const PAGE_CONFIG = {
   inventory: {
      title: "Inventory",
      ctaRoute: ROUTES.INVENTORY.ADD,
      ctaText: "Add New Item",
      skeleton: {
         rows: 6,
         columns: 6,
         flexWeights: [1, 0.8, 0.9, 0.6, 0.8, 0.5],
      },
   },
   warehouses: {
      title: "Warehouses",
      ctaRoute: ROUTES.WAREHOUSES.ADD,
      ctaText: "Add New Warehouse",
      skeleton: {
         rows: 6,
         columns: 5,
         flexWeights: [0.8, 1, 0.9, 1.1, 0.5],
      },
   },
};
