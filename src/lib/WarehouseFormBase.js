import FormPageBase from "./FormPageBase";
import {
   getWarehouseFieldValidity,
   getWarehousePayload,
} from "utils/warehouseFormUtils";

class WarehouseFormBase extends FormPageBase {
   getInitialFields = () => ({
      name: "",
      address: "",
      city: "",
      country: "",
      contactName: "",
      position: "",
      phone: "",
      email: "",
   });

   constructor(props) {
      super(props);
      this.state = {
         ...this.state,
         ...this.getInitialFields(),
      };
   }

   getFieldValidity = () => getWarehouseFieldValidity(this.state);
   buildPayload = (state) => getWarehousePayload(state);
}

export default WarehouseFormBase;
