import React from "react";
import { Link } from "react-router-dom";
import DeleteIco from "assets/icons/delete_outline-24px.svg";
import EditIco from "assets/icons/edit-24px.svg";
import ListRowCell from "./ListRowCell";
import "./ListRow.scss";

const ListRow = ({
   id,
   primaryLabel,
   variant,
   primaryText,
   detailRoute,
   editRoute,
   deleteName,
   onDelete,
   children,
}) => {
   return (
      <div
         role="row"
         className="list-row"
      >
         <ListRowCell
            label={primaryLabel}
            className={`list-row__label--main-${variant}`}
         >
            <Link
               to={detailRoute}
               className="list-row__info--main-link"
            >
               <p className="list-row__info--main">{primaryText}</p>
            </Link>
         </ListRowCell>

         {children}

         <div
            role="cell"
            className={`list-row__actions-block list-row__actions-block-${variant}`}
         >
            <button
               type="button"
               onClick={(e) => onDelete(id, deleteName, e.currentTarget)}
               className="list-row__delete-btn"
               aria-label={`Delete ${deleteName}`}
            >
               <img
                  src={DeleteIco}
                  alt=""
                  aria-hidden="true"
                  className="list-row__icon"
               />
            </button>
            <Link
               to={editRoute}
               className="list-row__link"
               aria-label={`Edit ${primaryText}`}
            >
               <img
                  src={EditIco}
                  alt=""
                  aria-hidden="true"
                  className="list-row__icon"
               />
            </Link>
         </div>
      </div>
   );
};

export default ListRow;
