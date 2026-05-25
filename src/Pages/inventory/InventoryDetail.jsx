import React from "react";
import QueryPageBase from "lib/QueryPageBase";
import PageHeadline from "components/PageHeadline/PageHeadline";
import PageError from "components/PageError/PageError";
import { ROUTES, ERROR_MESSAGES, INVENTORY_STATUS } from "constants";
import inventoryService from "services/inventoryService";
import { DetailValue, StatusTag } from "components/DetailDisplay/";
import "styles/InventoryDetail.scss";

class InventoryItemPage extends QueryPageBase {
   constructor(props) {
      super(props);
      this.state = {
         ...this.state,
         item: null,
      };
   }

   fetchData = (id) => inventoryService.getById(id);
   fetchErrorMessage = ERROR_MESSAGES.NOT_FOUND_ITEM;
   setData = (item) => ({ item });

   render() {
      const { isLoading, item, apiError } = this.state;

      if (!isLoading && !item) return this.renderError();

      const isOutOfStock = item?.status === INVENTORY_STATUS.OUT_OF_STOCK;

      const detailValueProps = { isLoading, classPrefix: "inventory-detail" };

      return (
         <>
            <PageHeadline
               title={item?.itemName}
               onBack={this.handleBack}
               editRoute={item ? ROUTES.INVENTORY.EDIT(item.id) : null}
               isLoading={isLoading}
            />
            <PageError apiError={apiError} />
            <div className="inventory-detail">
               <div className="inventory-detail__col">
                  <div>
                     <DetailValue
                        label="ITEM DESCRIPTION:"
                        value={item?.description}
                        {...detailValueProps}
                        shimmerWidth="100%"
                     />
                  </div>

                  <DetailValue
                     label="CATEGORY:"
                     value={item?.category}
                     {...detailValueProps}
                     shimmerWidth="40%"
                  />
               </div>
               <div className="inventory-detail__col inventory-detail__col--border">
                  <div className="inventory-detail__row">
                     <StatusTag
                        label="STATUS:"
                        status={item?.status}
                        isLoading={isLoading}
                        isOutOfStock={isOutOfStock}
                     />
                     <DetailValue
                        label="QUANTITY:"
                        value={item?.quantity}
                        {...detailValueProps}
                        shimmerWidth="75%"
                     />
                  </div>
                  <DetailValue
                     label="WAREHOUSE:"
                     value={item?.warehouseName}
                     {...detailValueProps}
                     shimmerWidth="35%"
                  />
               </div>
            </div>
         </>
      );
   }
}

export default InventoryItemPage;
