import React from "react";
import ListPageBase from "lib/ListPageBase";
import TableHeaders from "components/TableHeaders/TableHeaders";
import InventoryListItem from "components/ListRow/InventoryListItem";
import DeleteModal from "components/DeleteModal/DeleteModal";
import SkeletonTable from "components/SkeletonTable/SkeletonTable";
import ListPageHeadline from "components/ListPageHeadline/ListPageHeadline";
import PageError from "components/PageError/PageError";
import "styles/Pages.scss";
import Table from "components/Table/Table";
import { INVENTORY_HEADERS } from "constants/inventory";
import { ROUTES } from "constants/routes";
import inventoryService from "services/inventoryService";

class Inventory extends ListPageBase {
   fetchData = () => inventoryService.getAll();
   performDelete = (id) => inventoryService.delete(id);

   filterData = (arr, query) =>
      arr.filter(({ itemName, category, status, warehouseName }) =>
         [itemName, category, status, warehouseName].some((val) =>
            val?.toLowerCase().includes(query),
         ),
      );

   render() {
      const {
         isLoading,
         apiError,
         sortConfig,
         toDeleteId,
         toDeleteName,
         searchInput,
         searchQuery,
      } = this.state;

      return (
         <>
            <ListPageHeadline
               title={"Inventory"}
               ctaRoute={ROUTES.INVENTORY.ADD}
               ctaText="Add New Item"
               onSearch={this.handleSearch}
               searchValue={searchInput}
            />
            <PageError apiError={apiError} />
            <Table
               isLoading={isLoading}
               searchQuery={searchQuery}
               isSearchEmpty={this.isSearchEmpty}
               headers={
                  <TableHeaders
                     headers={INVENTORY_HEADERS}
                     handleSort={this.handleSort}
                     sortConfig={sortConfig}
                  />
               }
               skeleton={
                  <SkeletonTable
                     rows={6}
                     columns={6}
                     flexWeights={[1, 0.8, 0.9, 0.6, 0.8, 0.5]}
                  />
               }
               rows={this.getFilteredArray().map((itemObj) => (
                  <InventoryListItem
                     key={itemObj.id}
                     itemObj={itemObj}
                     onDelete={this.toggleModal}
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

export default Inventory;
