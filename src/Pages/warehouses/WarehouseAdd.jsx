import React from "react";
import WarehouseForm from "components/FormComponents/WarehouseForm/WarehouseForm";
import WarehouseFormBase from "lib/WarehouseFormBase";
import { ROUTES } from "constants";
import warehouseService from "services/warehouseService";

class AddWarehousePage extends WarehouseFormBase {
   submitData = (payload) => warehouseService.add(payload);
   getRedirectPath = () => ROUTES.WAREHOUSES.LIST;

   render() {
      return (
         <WarehouseForm
            title="Add New Warehouse"
            submitLabel="Add Warehouse"
            variant="add"
            {...this.state}
            onSubmit={this.submitHandler}
            onChange={this.handleChange}
            onBack={this.handleBack}
         />
      );
   }
}

export default AddWarehousePage;
