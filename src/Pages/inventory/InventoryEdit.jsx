import React from "react";
import InventoryForm from "components/FormComponents/InventoryForm/InventoryForm";
import SkeletonView from "components/SkeletonView/SkeletonView";
import InventoryFormBase from "lib/InventoryFormBase";
import { ROUTES } from "constants/routes";
import inventoryService from "services/inventoryService";
import warehouseService from "services/warehouseService";

class EditInventoryItem extends InventoryFormBase {
   prefetchData = () => {
      const { id } = this.props.match.params;

      return Promise.all([
         inventoryService.getById(id),
         warehouseService.getAll(),
      ]).then(([item, warehouses]) => ({
         warehouseArr: warehouses,
         ...item,
      }));
   };

   submitData = (payload) =>
      inventoryService.update(this.props.match.params.id, payload);
   getRedirectPath = () => ROUTES.INVENTORY.DETAIL(this.props.match.params.id);

   render() {
      if (this.state.isLoading)
         return <SkeletonView variant="inventory-form" />;

      return (
         <InventoryForm
            title={`Edit Inventory Item${
               this.state.itemName ? `: ${this.state.itemName}` : ""
            }`}
            submitLabel="Save"
            variant="edit"
            {...this.state}
            isInStock={this.isInStock()}
            onSubmit={this.submitHandler}
            onChange={this.handleChange}
            onBack={this.handleBack}
         />
      );
   }
}

export default EditInventoryItem;
