import React from "react";
import ListPageBase from "lib/ListPageBase";
import TableHeaders from "components/TableHeaders/TableHeaders";
import WarehouseListItem from "components/ListRow/WarehouseListItem";
import DeleteModal from "components/DeleteModal/DeleteModal";
import SkeletonTable from "components/SkeletonTable/SkeletonTable";
import ListPageHeadline from "components/ListPageHeadline/ListPageHeadline";
import PageError from "components/PageError/PageError";
import Table from "components/Table/Table";
import { WAREHOUSE_HEADERS } from "constants/warehouse";
import { ROUTES } from "constants/routes";
import warehouseService from "services/warehouseService";

class Warehouses extends ListPageBase {
   fetchData = () => warehouseService.getAll();
   performDelete = (id) => warehouseService.delete(id);

   filterData = (arr, query) =>
      arr.filter(({ name, city, address, contact }) =>
         [
            name,
            city,
            address,
            contact?.name,
            contact?.email,
            contact?.phone,
         ].some((val) => val?.toLowerCase().includes(query)),
      );

   // nested key traversal for contact.name / contact.email
   getSortableValue = (obj, key) => {
      if (key === "contact.name") return obj.contact?.name || "";
      if (key === "contact.email") return obj.contact?.email || "";
      return obj[key] || "";
   };

   render() {
      const {
         sortConfig,
         isLoading,
         apiError,
         toDeleteId,
         toDeleteName,
         searchInput,
         searchQuery,
      } = this.state;

      return (
         <>
            <ListPageHeadline
               title={"Warehouses"}
               ctaRoute={ROUTES.WAREHOUSES.ADD}
               ctaText="Add New Warehouse"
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
                     headers={WAREHOUSE_HEADERS}
                     handleSort={this.handleSort}
                     sortConfig={sortConfig}
                  />
               }
               skeleton={
                  <SkeletonTable
                     rows={6}
                     columns={5}
                     flexWeights={[0.8, 1, 0.9, 1.1, 0.5]}
                  />
               }
               rows={this.getFilteredArray().map((warehouseObj) => (
                  <WarehouseListItem
                     key={warehouseObj.id}
                     warehouseObj={warehouseObj}
                     onDelete={this.toggleModal}
                  />
               ))}
            />

            <DeleteModal
               toDeleteId={toDeleteId}
               toDeleteName={toDeleteName}
               toDeleteType="warehouse"
               handleCancel={this.resetDelete}
               handleConfirm={this.handleConfirm}
               closingStatement="from the list of warehouses"
            />
         </>
      );
   }
}

export default Warehouses;
