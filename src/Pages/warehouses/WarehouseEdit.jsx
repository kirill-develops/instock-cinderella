import React from "react";
import FormPageBase from "lib/FormPageBase";
import WarehouseForm from "components/FormComponents/WarehouseForm/WarehouseForm";
import apiUtils from "utils/apiUtils";
import SkeletonView from "components/SkeletonView/SkeletonView";
import { ROUTES } from "constants/routes";

class EditWarehouse extends FormPageBase {
   prefetchData = () => {
      const { id } = this.props.match.params;
      return apiUtils.getWarehouseById(id).then((r) => {
         const { name, address, city, country, contact } = r.data;
         return {
            name,
            address,
            city,
            country,
            contactName: contact.name,
            position: contact.position,
            phone: contact.phone,
            email: contact.email,
         };
      });
   };

   submitData = (payload) =>
      apiUtils.updateWarehouse(this.props.match.params.id, payload);
   getRedirectPath = () => ROUTES.WAREHOUSES.DETAIL(this.props.match.params.id);

   render() {
      if (this.state.isLoading) return <SkeletonView variant="warehouse" />;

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
