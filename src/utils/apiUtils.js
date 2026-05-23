import axios from "axios";
import { API } from "constants/api";

const getBaseUrl = () => {
   const baseUrl =
      process.env.REACT_APP_BASE_URL ||
      process.env.REACT_APP_BASE_URL_DEV ||
      process.env.REACT_APP_BASE_URL_PROD ||
      "http://localhost:8080";

   return baseUrl.trim().replace(/\/+$/, "");
};

const apiClient = axios.create({
   baseURL: getBaseUrl(),
});

const apiUtils = {
   getAllWarehouses: () => apiClient.get(API.WAREHOUSES.ALL),
   getWarehouseById: (id) => apiClient.get(API.WAREHOUSES.BY_ID(id)),
   addWarehouse: (payload) => apiClient.post(API.WAREHOUSES.ALL, payload),
   updateWarehouse: (id, payload) =>
      apiClient.put(API.WAREHOUSES.BY_ID(id), payload),
   deleteWarehouse: (id) => apiClient.delete(API.WAREHOUSES.BY_ID(id)),

   getAllInventory: () => apiClient.get(API.INVENTORY.ALL),
   getInventoryById: (id) => apiClient.get(API.INVENTORY.BY_ID(id)),
   addInventory: (payload) => apiClient.post(API.INVENTORY.ALL, payload),
   updateInventory: (id, payload) =>
      apiClient.put(API.INVENTORY.BY_ID(id), payload),
   deleteInventory: (id) => apiClient.delete(API.INVENTORY.BY_ID(id)),
};

export default apiUtils;
