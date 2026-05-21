import React from "react";
import SortIco from "../../assets/icons/sort-24px.svg";
import "./TableHeaders.scss";

const TableHeaders = ({ headers, handleSort, sortConfig }) => {
   return (
      <div
         className="header-wrapper"
         role="row"
      >
         {headers.map((header) => {
            const isSorted = sortConfig?.key === header.key;
            const ariaSort = !isSorted
               ? "none"
               : sortConfig.isAscending
                 ? "ascending"
                 : "descending";
            const flexStyles = { flex: `${header.flex} 1 0` };

            return (
               <div
                  key={header.key}
                  role="columnheader"
                  className="header"
                  style={flexStyles}
                  aria-sort={header.key ? ariaSort : undefined}
               >
                  <span className="header__label">{header.name}</span>
                  {header.key && (
                     <button
                        type="button"
                        onClick={() => handleSort(header)}
                        className={`header__sort-btn${isSorted ? " header__sort-btn--active" : ""}`}
                        aria-label={`Sort by ${header.name}${isSorted ? ` ${ariaSort}` : ""}`}
                     >
                        <img
                           src={SortIco}
                           alt=""
                           className="header__icon"
                           aria-hidden="true"
                        />
                     </button>
                  )}
               </div>
            );
         })}
      </div>
   );
};

export default TableHeaders;
