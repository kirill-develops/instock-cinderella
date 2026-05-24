import React from "react";
import FormPageBase from "lib/FormPageBase";
import WarehouseForm from "components/FormComponents/WarehouseForm/WarehouseForm";
import SkeletonView from "components/SkeletonView/SkeletonView";
import { ROUTES } from "constants/routes";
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
      if (this.state.isLoading)
         return <SkeletonView variant="warehouse-form" />;

      return (
         <WarehouseForm
            title={`Edit Warehouse${
               this.state.name ? `: ${this.state.name}` : ""
            }`}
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
