import React from "react";
import InventoryForm from "components/FormComponents/InventoryForm/InventoryForm";
import apiUtils from "utils/apiUtils";
import SkeletonView from "components/SkeletonView/SkeletonView";
import InventoryFormBase from "lib/InventoryFormBase";
import { ROUTES } from "constants/routes";

class AddInventoryItem extends InventoryFormBase {
   prefetchData = () =>
      apiUtils.getAllWarehouses().then((r) => ({ warehouseArr: r.data }));

   submitData = (payload) => apiUtils.addInventory(payload);
   getRedirectPath = () => ROUTES.INVENTORY.LIST;

   render() {
      if (this.state.isLoading) return <SkeletonView variant="inventory" />;

      return (
         <InventoryForm
            title="Add New Inventory Item"
            submitLabel="Add Item"
            variant="add"
            {...this.state}
            isInStock={this.isInStock()}
            onSubmit={this.submitHandler}
            onChange={this.handleChange}
            onBack={this.handleBack}
         />
      );
   }
}

export default AddInventoryItem;
