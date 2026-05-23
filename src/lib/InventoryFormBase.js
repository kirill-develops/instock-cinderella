import { INVENTORY_STATUS } from "constants/inventory";
import FormPageBase from "./FormPageBase";
import {
   getInventoryFieldValidity,
   getInventoryPayload,
} from "utils/inventoryFormUtils";

class InventoryFormBase extends FormPageBase {
   getInitialFields = () => ({
      warehouseArr: [],
      warehouseName: "",
      itemName: "",
      description: "",
      category: "",
      status: "",
      quantity: 0,
   });

   constructor(props) {
      super(props);
      this.state = {
         ...this.state,
         ...this.getInitialFields(),
      };
   }

   getFieldValidity = () => getInventoryFieldValidity(this.state);
   buildPayload = (state) => getInventoryPayload(state);
   isInStock = () => this.state.status === INVENTORY_STATUS.IN_STOCK;
}

export default InventoryFormBase;
