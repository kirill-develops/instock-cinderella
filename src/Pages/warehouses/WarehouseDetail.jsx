import React from "react";
import TableHeaders from "components/TableHeaders/TableHeaders";
import InventoryListItem from "components/ListRow/InventoryListItem";
import DeleteModal from "components/DeleteModal/DeleteModal";
import SkeletonTable from "components/SkeletonTable/SkeletonTable";
import ListPageBase from "lib/ListPageBase";
import PageHeadline from "components/PageHeadline/PageHeadline";
import PageError from "components/PageError/PageError";
import Table from "components/Table/Table";
import { WAREHOUSE_INVENTORY_HEADERS } from "constants/warehouse";
import { ROUTES } from "constants/routes";
import SkeletonView from "components/SkeletonView/SkeletonView";
import { ERROR_MESSAGES } from "constants/messages";
import warehouseService from "services/warehouseService";
import "styles/Pages.scss";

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
      if (this.state.isLoading) return <SkeletonView variant="warehouse" />;
      if (!this.state.warehouse) return this.renderError();

      const {
         isLoading,
         apiError,
         sortConfig,
         warehouse,
         toDeleteId,
         toDeleteName,
      } = this.state;

      return (
         <>
            <PageHeadline
               title={warehouse.name}
               onBack={this.handleBack}
               editRoute={ROUTES.WAREHOUSES.EDIT(warehouse.id)}
            />
            <PageError apiError={apiError} />
            <div className="warehouse-page__info">
               <div className="warehouse-page__col">
                  <h4 className="warehouse-page__label">WAREHOUSE ADDRESS:</h4>
                  <p className="warehouse-page__value">
                     {`${warehouse.address}, `}
                     <span className="warehouse-page__value--break">{`${warehouse.city}, ${warehouse.country}`}</span>
                  </p>
               </div>
               <div className="warehouse-page__group">
                  <div className="warehouse-page__col">
                     <h4 className="warehouse-page__label">CONTACT NAME:</h4>
                     <p className="warehouse-page__value">
                        {warehouse.contact.name}
                     </p>
                     <p className="warehouse-page__value">
                        {warehouse.contact.position}
                     </p>
                  </div>
                  <div className="warehouse-page__col">
                     <h4 className="warehouse-page__label">
                        CONTACT INFORMATION:
                     </h4>
                     <p className="warehouse-page__value">
                        {warehouse.contact.phone}
                     </p>
                     <p className="warehouse-page__value">
                        {warehouse.contact.email}
                     </p>
                  </div>
               </div>
            </div>
            <Table
               headers={
                  <TableHeaders
                     headers={WAREHOUSE_INVENTORY_HEADERS}
                     handleSort={this.handleSort}
                     sortConfig={sortConfig}
                  />
               }
               skeleton={
                  <SkeletonTable
                     rows={6}
                     columns={5}
                     flexWeights={[1, 1, 1, 1, 0.5]}
                  />
               }
               rows={warehouse.inventory.map((item) => (
                  <InventoryListItem
                     key={item.id}
                     itemObj={item}
                     onDelete={this.toggleModal}
                     isWarehouseView
                  />
               ))}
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
