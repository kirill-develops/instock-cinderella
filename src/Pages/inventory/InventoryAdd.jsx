import React from "react";
import InventoryForm from "components/FormComponents/InventoryForm/InventoryForm";
import SkeletonView from "components/SkeletonView/SkeletonView";
import InventoryFormBase from "lib/InventoryFormBase";
import { ROUTES } from "constants/routes";
import inventoryService from "services/inventoryService";
import warehouseService from "services/warehouseService";

class AddInventoryItem extends InventoryFormBase {
   prefetchData = () =>
      warehouseService
         .getAll()
         .then((warehouses) => ({ warehouseArr: warehouses }));

   submitData = (formState) => inventoryService.add(formState);
   getRedirectPath = () => ROUTES.INVENTORY.LIST;

   render() {
      if (this.state.isLoading)
         return <SkeletonView variant="inventory-form" />;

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
