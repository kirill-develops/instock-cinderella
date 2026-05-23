import React from "react";
import apiUtils from "utils/apiUtils";
import TableHeaders from "components/TableHeaders/TableHeaders";
import InventoryListItem from "components/ListRow/InventoryListItem";
import DeleteModal from "components/DeleteModal/DeleteModal";
import SkeletonTable from "components/SkeletonTable/SkeletonTable";
import ListPageBase from "lib/ListPageBase";
import PageHeader from "components/PageHeader/PageHeader";
import PageError from "components/PageError/PageError";
import "styles/Pages.scss";
import Table from "components/Table/Table";
import { WAREHOUSE_INVENTORY_HEADERS } from "constants/warehouse";
import { ROUTES } from "constants/routes";
import SkeletonView from "components/SkeletonView/SkeletonView";
import { ERROR_MESSAGES } from "constants/messages";

class WarehousePage extends ListPageBase {
   constructor(props) {
      super(props);
      this.state = {
         isLoading: true,
         warehouse: null,
         toDeleteId: "",
         toDeleteName: "",
         apiError: "",
         sortConfig: { key: "", isAscending: true },
      };
   }

   fetchData = (id) => apiUtils.getWarehouseById(id).then((r) => r.data);
   fetchErrorMessage = ERROR_MESSAGES.NOT_FOUND_WAREHOUSE;
   setData = (warehouse) => ({ warehouse });
   getDataArray = (state) => state.warehouse?.inventory || [];
   setDataArray = (arr, prevState) => ({
      warehouse: { ...prevState.warehouse, inventory: arr },
   });
   performDelete = (id) => apiUtils.deleteInventory(id);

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
            <PageHeader
               title={warehouse?.name}
               onBack={this.handleBack}
               editRoute={ROUTES.WAREHOUSES.EDIT(warehouse.id)}
            />
            <PageError apiError={apiError} />
            <div className="warehouse-page__info-panel">
               <div className="warehouse-page__info-body">
                  <div className="warehouse-page__address">
                     <div className="warehouse-page__info-group warehouse-page__info-group--mobile">
                        <h4 className="warehouse-page__info-label">
                           WAREHOUSE ADDRESS:
                        </h4>
                        <p className="warehouse-page__info-value">{`${warehouse.address}, ${warehouse.city}, ${warehouse.country}`}</p>
                     </div>
                     <div className="warehouse-page__info-group warehouse-page__info-group--tablet">
                        <h4 className="warehouse-page__info-label">
                           WAREHOUSE ADDRESS:
                        </h4>
                        <p className="warehouse-page__info-value">{`${warehouse.address},`}</p>
                        <p className="warehouse-page__info-value">{`${warehouse.city}, ${warehouse.country}`}</p>
                     </div>
                  </div>
                  <div className="warehouse-page__contact">
                     <div className="warehouse-page__info-group">
                        <h4 className="warehouse-page__info-label">
                           CONTACT NAME:
                        </h4>
                        <p className="warehouse-page__info-value">
                           {warehouse.contact.name}
                        </p>
                        <p className="warehouse-page__info-value">
                           {warehouse.contact.position}
                        </p>
                     </div>
                     <div className="warehouse-page__info-group warehouse-page__info-group--padded">
                        <h4 className="warehouse-page__info-label">
                           CONTACT INFORMATION:
                        </h4>
                        <p className="warehouse-page__info-value">
                           {warehouse.contact.phone}
                        </p>
                        <p className="warehouse-page__info-value">
                           {warehouse.contact.email}
                        </p>
                     </div>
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
               skeleton={
                  <SkeletonTable
                     rows={6}
                     columns={5}
                     flexWeights={[1, 1, 1, 1, 0.5]}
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
