import { Link } from "react-router-dom";
import "./ListPageHeadline.scss";
import SearchIco from "assets/icons/search-24px.svg";

const ListPageHeadline = ({
   title,
   ctaRoute,
   ctaText,
   onSearch,
   searchValue,
   isDisabled = false,
}) => (
   <div className="list-header">
      <h1 className="list-header__title">{title}</h1>
      <div className="list-header__actions">
         <div className="list-header__search-housing">
            <input
               type="search"
               name="search"
               placeholder="Search..."
               className={`list-header__search${
                  isDisabled ? " list-header__search--disabled" : ""
               }`}
               aria-label={`Search ${title}`}
               value={searchValue}
               onChange={onSearch}
            />
            <img
               src={SearchIco}
               alt=""
               aria-hidden="true"
               className="list-header__search-icon"
            />
         </div>
         {ctaRoute && ctaText && (
            <div className="list-header__cta-housing">
               <Link
                  to={ctaRoute}
                  aria-disabled={isDisabled}
                  onClick={isDisabled ? (e) => e.preventDefault() : undefined}
                  className={`list-header__cta${
                     isDisabled ? " list-header__cta--disabled" : ""
                  }`}
               >
                  {ctaText}
               </Link>
            </div>
         )}
      </div>
   </div>
);

export default ListPageHeadline;
