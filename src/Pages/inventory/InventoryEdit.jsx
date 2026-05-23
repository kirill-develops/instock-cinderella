import React from "react";
import InventoryForm from "components/FormComponents/InventoryForm/InventoryForm";
import apiUtils from "utils/apiUtils";
import SkeletonView from "components/SkeletonView/SkeletonView";
import InventoryFormBase from "lib/InventoryFormBase";
import { ROUTES } from "constants/routes";

class EditInventoryItem extends InventoryFormBase {
   prefetchData = () => {
      const { id } = this.props.match.params;

      return Promise.all([
         apiUtils.getInventoryById(id),
         apiUtils.getAllWarehouses(),
      ]).then(([inv, warehouses]) => ({
         warehouseArr: warehouses.data,
         ...inv.data,
      }));
   };

   submitData = (payload) =>
      apiUtils.updateInventory(this.props.match.params.id, payload);
   getRedirectPath = () => ROUTES.INVENTORY.DETAIL(this.props.match.params.id);

   render() {
      if (this.state.isLoading) return <SkeletonView variant="inventory" />;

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
