import React from "react";
import QueryPageBase from "lib/QueryPageBase";
import PageHeadline from "components/PageHeadline/PageHeadline";
import "styles/Pages.scss";
import SkeletonView from "components/SkeletonView/SkeletonView";
import PageError from "components/PageError/PageError";
import { ROUTES } from "constants/routes";
import { ERROR_MESSAGES } from "constants/messages";
import inventoryService from "services/inventoryService";
import { INVENTORY_STATUS } from "constants/inventory";

class InventoryItemPage extends QueryPageBase {
   constructor(props) {
      super(props);
      this.state = {
         isLoading: true,
         item: null,
         apiError: "",
      };
   }

   fetchData = (id) => inventoryService.getById(id);
   fetchErrorMessage = ERROR_MESSAGES.NOT_FOUND_ITEM;
   setData = (item) => ({ item });

   render() {
      if (this.state.isLoading) return <SkeletonView variant="detail" />;
      if (!this.state.item) return this.renderError();

      const {
         item: {
            id,
            description,
            category,
            itemName,
            warehouseName,
            quantity,
            status,
         },
         apiError,
      } = this.state;

      const isOutOfStock = status === INVENTORY_STATUS.OUT_OF_STOCK;

      return (
         <>
            <PageHeadline
               title={itemName}
               onBack={this.handleBack}
               editRoute={ROUTES.INVENTORY.EDIT(id)}
            />
            <PageError apiError={apiError} />
            <div className="item-details__block">
               <div className="item-details__highlights">
                  <div className="item-details__field">
                     <h4 className="item-details__label">ITEM DESCRIPTION:</h4>
                     <p className="item-details__value">{description}</p>
                  </div>
                  <div className="item-details__field">
                     <h4 className="item-details__label">CATEGORY:</h4>
                     <p className="item-details__value">{category}</p>
                  </div>
               </div>
               <div className="item-details__more-info">
                  <div className="item-details__status-qty">
                     <div className="item-details__field">
                        <h4 className="item-details__label">STATUS:</h4>
                        <span
                           className={`item-details__status-tag item-details__status-tag--${
                              isOutOfStock ? "out-stock" : "in-stock"
                           }`}
                        >
                           {status}
                        </span>
                     </div>
                     <div className="item-details__field">
                        <h4 className="item-details__label">QUANTITY:</h4>
                        <p className="item-details__value">{quantity}</p>
                     </div>
                  </div>
                  <div className="item-details__field">
                     <h4 className="item-details__label">WAREHOUSE:</h4>
                     <p className="item-details__value">{warehouseName}</p>
                  </div>
               </div>
            </div>
         </>
      );
   }
}

export default InventoryItemPage;
