import React from "react";
import InventoryForm from "components/FormComponents/InventoryForm/InventoryForm";
import InventoryFormBase from "lib/InventoryFormBase";
import { ROUTES } from "constants";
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
      return (
         <InventoryForm
            title={this.state.itemName ? `${this.state.itemName}` : ""}
            titlePrefix="Edit Inventory Item: "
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
