import apiUtils from "utils/apiUtils";
import { getInventoryPayload } from "utils/inventoryFormUtils";

const normalizeInventory = (raw) => ({
   id: raw.id,
   itemName: raw.itemName,
   description: raw.description,
   category: raw.category,
   status: raw.status,
   quantity: raw.quantity,
   warehouseName: raw.warehouseName ?? raw.warehouse ?? "",
   warehouseId: raw.warehouseId ?? raw.warehouse_id ?? null,
});

const inventoryService = {
   getAll: () =>
      apiUtils.getAllInventory().then((r) => r.data.map(normalizeInventory)),

   getById: (id) =>
      apiUtils.getInventoryById(id).then((r) => normalizeInventory(r.data)),

   add: (formState) => apiUtils.addInventory(getInventoryPayload(formState)),

   update: (id, formState) =>
      apiUtils.updateInventory(id, getInventoryPayload(formState)),

   delete: (id) => apiUtils.deleteInventory(id),
};

export default inventoryService;
