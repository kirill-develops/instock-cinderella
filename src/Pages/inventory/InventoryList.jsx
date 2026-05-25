import React from "react";
import ListPageBase from "lib/ListPageBase";
import TableHeaders from "components/TableHeaders/TableHeaders";
import InventoryListItem from "components/ListRow/InventoryListItem";
import DeleteModal from "components/DeleteModal/DeleteModal";
import ListPageHeadline from "components/ListPageHeadline/ListPageHeadline";
import PageError from "components/PageError/PageError";
import Table from "components/Table/Table";
import inventoryService from "services/inventoryService";
import SkeletonTable from "components/SkeletonTable/SkeletonTable";
import { INVENTORY_HEADERS, PAGE_CONFIG } from "constants";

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
               {...PAGE_CONFIG.inventory}
               onSearch={this.handleSearch}
               searchValue={searchInput}
               isDisabled={isLoading}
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
               rows={this.getFilteredArray().map((itemObj) => (
                  <InventoryListItem
                     key={itemObj.id}
                     itemObj={itemObj}
                     onDelete={this.toggleModal}
                  />
               ))}
               skeleton={<SkeletonTable {...PAGE_CONFIG.inventory.skeleton} />}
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
