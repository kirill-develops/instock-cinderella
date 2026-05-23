import React from "react";
import ListRow from "./ListRow";
import ListRowCell from "./ListRowCell";
import { ROUTES } from "constants/routes";

export default function WarehouseItem({ warehouseObj, onDelete }) {
   const { address, city, country, name, contact, id } = warehouseObj;

   return (
      <ListRow
         id={id}
         primaryLabel="WAREHOUSE"
         variant="warehouse"
         primaryText={name}
         detailRoute={ROUTES.WAREHOUSES.DETAIL(id)}
         editRoute={ROUTES.WAREHOUSES.EDIT(id)}
         deleteName={name}
         onDelete={onDelete}
      >
         <ListRowCell
            label={"ADDRESS"}
            className={"list-row__label--addy"}
         >
            <p className="list-row__info">{address},</p>
            <p className="list-row__info">
               {city}, {country}
            </p>
         </ListRowCell>
         <ListRowCell
            label={"CONTACT NAME"}
            className={"list-row__label--contact"}
         >
            <p className="list-row__info">{contact.name}</p>
         </ListRowCell>
         <ListRowCell
            label={"CONTACT INFORMATION"}
            className={"list-row__label--details"}
         >
            <p className="list-row__info">{contact.phone}</p>
            <p className="list-row__info">{contact.email}</p>
         </ListRowCell>
      </ListRow>
   );
}
