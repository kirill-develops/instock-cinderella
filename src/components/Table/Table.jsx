import EmptySearch from "components/EmptySearchError/EmptySearchError";
import { Children } from "react";

export default function Table({
   headers,
   rows,
   skeleton,
   isLoading = false,
   isSearchEmpty = false,
   searchQuery = "",
}) {
   const rowCount = isLoading ? -1 : Children.count(rows) + 1;

   return (
      <div
         role="table"
         aria-rowcount={rowCount}
      >
         <div role="rowgroup">{headers}</div>
         <div
            role="rowgroup"
            aria-busy={isLoading}
         >
            {isLoading ? (
               skeleton
            ) : isSearchEmpty ? (
               <EmptySearch query={searchQuery} />
            ) : (
               rows
            )}
         </div>
      </div>
   );
}
