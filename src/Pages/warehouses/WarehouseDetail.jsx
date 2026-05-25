import React from "react";
import TableHeaders from "components/TableHeaders/TableHeaders";
import InventoryListItem from "components/ListRow/InventoryListItem";
import DeleteModal from "components/DeleteModal/DeleteModal";
import SkeletonTable from "components/SkeletonTable/SkeletonTable";
import ListPageBase from "lib/ListPageBase";
import PageHeadline from "components/PageHeadline/PageHeadline";
import PageError from "components/PageError/PageError";
import Table from "components/Table/Table";
import { DetailAddress, DetailValue } from "components/DetailDisplay";
import { WAREHOUSE_INVENTORY_HEADERS, ROUTES } from "constants";
import { ERROR_MESSAGES } from "constants";
import warehouseService from "services/warehouseService";
import "styles/WarehouseDetail.scss";

class WarehousePage extends ListPageBase {
   constructor(props) {
      super(props);
      this.state = {
         warehouse: null,
         toDeleteId: "",
         toDeleteName: "",
         apiError: "",
         sortConfig: { key: "", isAscending: true },
      };
   }

   fetchData = (id) => warehouseService.getById(id);
   fetchErrorMessage = ERROR_MESSAGES.NOT_FOUND_WAREHOUSE;
   setData = (warehouse) => ({ warehouse });
   getDataArray = (state) => state.warehouse?.inventory || [];
   setDataArray = (arr, prevState) => ({
      warehouse: { ...prevState.warehouse, inventory: arr },
   });
   performDelete = (id) => warehouseService.delete(id);

   render() {
      const {
         isLoading,
         warehouse,
         apiError,
         sortConfig,
         toDeleteId,
         toDeleteName,
      } = this.state;

      if (!isLoading && !warehouse) return this.renderError();

      const detailValueProps = { isLoading, classPrefix: "warehouse-page" };

      return (
         <>
            <PageHeadline
               title={warehouse?.name}
               onBack={this.handleBack}
               editRoute={
                  warehouse ? ROUTES.WAREHOUSES.EDIT(warehouse.id) : null
               }
               isLoading={isLoading}
            />
            <PageError apiError={apiError} />
            <div className="warehouse-page">
               <div className="warehouse-page__col">
                  <DetailAddress
                     label="WAREHOUSE ADDRESS:"
                     warehouse={warehouse}
                     isLoading={isLoading}
                  />
               </div>
               <div className="warehouse-page__group">
                  <div className="warehouse-page__col">
                     <DetailValue
                        label="CONTACT NAME:"
                        value={warehouse?.contact?.name}
                        {...detailValueProps}
                        shimmerWidth="55%"
                     />
                     <DetailValue
                        value={warehouse?.contact?.position}
                        {...detailValueProps}
                        shimmerWidth="40%"
                        stacked
                     />
                  </div>
                  <div className="warehouse-page__col">
                     <DetailValue
                        label="CONTACT INFORMATION:"
                        value={warehouse?.contact?.phone}
                        {...detailValueProps}
                        shimmerWidth="60%"
                     />
                     <DetailValue
                        value={warehouse?.contact?.email}
                        {...detailValueProps}
                        shimmerWidth="70%"
                        stacked
                     />
                  </div>
               </div>
            </div>
            <Table
               isLoading={isLoading}
               headers={
                  <TableHeaders
                     headers={WAREHOUSE_INVENTORY_HEADERS}
                     handleSort={this.handleSort}
                     sortConfig={sortConfig}
                  />
               }
               rows={warehouse?.inventory.map((item) => (
                  <InventoryListItem
                     key={item.id}
                     itemObj={item}
                     onDelete={this.toggleModal}
                     isWarehouseView
                  />
               ))}
               skeleton={
                  <SkeletonTable
                     rows={6}
                     columns={5}
                     flexWeights={[1, 1, 1, 1, 0.5]}
                  />
               }
            />
            <DeleteModal
               toDeleteId={toDeleteId}
               toDeleteName={toDeleteName}
               toDeleteType="inventory item"
               handleCancel={this.resetDelete}
               handleConfirm={this.handleConfirm}
               closingStatement="from the inventory list"
            />
         </>
      );
   }
}

export default WarehousePage;
