import React from "react";
import SortIco from "../../assets/icons/sort-24px.svg";
import "./TableHeaders.scss";

const TableHeaders = ({ headers, handleSort }) => {
   return (
      <div className="header-wrapper">
         {headers.map((header, i) => (
            <div
               key={header.key}
               className="header"
               style={{ flex: `${header.flex} 1 0` }}
            >
               <>
                  <h3 className="header__label">{header.name}</h3>
                  <button
                     type="button"
                     onClick={() => handleSort(header)}
                     className="header__sort-btn"
                     aria-label={`Sort by ${header.name}`}
                  >
                     <img
                        src={SortIco}
                        alt=""
                        className="header__icon"
                     />
                  </button>
               </>
            </div>
         ))}
      </div>
   );
};

export default TableHeaders;
