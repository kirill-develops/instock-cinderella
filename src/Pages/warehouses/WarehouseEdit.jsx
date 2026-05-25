import React from "react";
import FormPageBase from "lib/FormPageBase";
import WarehouseForm from "components/FormComponents/WarehouseForm/WarehouseForm";
import { ROUTES } from "constants";
import warehouseService from "services/warehouseService";

class EditWarehouse extends FormPageBase {
   prefetchData = () => {
      const { id } = this.props.match.params;
      return warehouseService.getById(id);
   };

   submitData = (payload) =>
      warehouseService.update(this.props.match.params.id, payload);
   getRedirectPath = () => ROUTES.WAREHOUSES.DETAIL(this.props.match.params.id);

   render() {
      return (
         <WarehouseForm
            titlePrefix="Edit Warehouse: "
            title={this.state.name ? `${this.state.name}` : ""}
            submitLabel="Save"
            variant="edit"
            {...this.state}
            onSubmit={this.submitHandler}
            onChange={this.handleChange}
            onBack={this.handleBack}
         />
      );
   }
}

export default EditWarehouse;
