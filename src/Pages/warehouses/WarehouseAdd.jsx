import React from "react";
import WarehouseForm from "components/FormComponents/WarehouseForm/WarehouseForm";
import apiUtils from "utils/apiUtils";
import SkeletonView from "components/SkeletonView/SkeletonView";
import WarehouseFormBase from "lib/WarehouseFormBase";
import { ROUTES } from "constants/routes";

class AddWarehousePage extends WarehouseFormBase {
   submitData = (payload) => apiUtils.addWarehouse(payload);
   getRedirectPath = () => ROUTES.WAREHOUSES.LIST;

   render() {
      if (this.state.isLoading) return <SkeletonView variant="warehouse" />;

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
