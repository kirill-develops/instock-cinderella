import apiUtils from "utils/apiUtils";
import { getWarehousePayload } from "utils/warehouseFormUtils";

const normalizeWarehouse = (raw) => ({
   id: raw.id,
   name: raw.name,
   address: raw.address,
   city: raw.city,
   country: raw.country,
   contactName: raw.contact?.name ?? raw.contactName ?? "",
   position: raw.contact?.position ?? raw.position ?? "",
   phone: raw.contact?.phone ?? raw.phone ?? "",
   email: raw.contact?.email ?? raw.email ?? "",
   contact: {
      name: raw.contact?.name ?? raw.contactName ?? "",
      position: raw.contact?.position ?? raw.position ?? "",
      phone: raw.contact?.phone ?? raw.phone ?? "",
      email: raw.contact?.email ?? raw.email ?? "",
   },
   inventory: raw.inventory ?? [],
});

const warehouseService = {
   getAll: () =>
      apiUtils.getAllWarehouses().then((r) => r.data.map(normalizeWarehouse)),

   getById: (id) =>
      apiUtils.getWarehouseById(id).then((r) => normalizeWarehouse(r.data)),

   add: (formState) => apiUtils.addWarehouse(getWarehousePayload(formState)),

   update: (id, formState) =>
      apiUtils.updateWarehouse(id, getWarehousePayload(formState)),

   delete: (id) => apiUtils.deleteWarehouse(id),
};

export default warehouseService;
