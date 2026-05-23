import React from "react";
import ListRow from "./ListRow";
import ListRowCell from "./ListRowCell";
import { ROUTES } from "constants/routes";

export default function InventoryItem({
   itemObj,
   onDelete,
   isWarehouseView = false,
}) {
   const { category, itemName, id, quantity, status, warehouseName } = itemObj;

   const isOutOfStock = status.toLowerCase() === "out of stock";
   const statusClassName = isOutOfStock
      ? "list-row__info--out-stock"
      : "list-row__info--in-stock";

   return (
      <ListRow
         id={id}
         primaryLabel="INVENTORY ITEM"
         variant="inventory"
         primaryText={itemName}
         detailRoute={ROUTES.INVENTORY.DETAIL(id)}
         editRoute={ROUTES.INVENTORY.EDIT(id)}
         deleteName={itemName}
         onDelete={onDelete}
      >
         <ListRowCell
            label={"STATUS"}
            className={"list-row__label--status"}
         >
            <p className={`list-row__info ${statusClassName}`}>
               {status.toUpperCase()}
            </p>
         </ListRowCell>
         <ListRowCell
            label={"CATEGORY"}
            className={"list-row__label--category"}
         >
            <p className="list-row__info">{category}</p>
         </ListRowCell>
         <ListRowCell
            label={"QTY"}
            className={"list-row__label--qty"}
         >
            <p className="list-row__info">{quantity}</p>
         </ListRowCell>
         {!isWarehouseView && (
            <ListRowCell
               label={"WAREHOUSE"}
               className={"list-row__label--warehouse"}
            >
               <p className="list-row__info">{warehouseName}</p>
            </ListRowCell>
         )}
      </ListRow>
   );
}
