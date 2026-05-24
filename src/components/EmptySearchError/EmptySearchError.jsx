import "./EmptySearchError.scss";

export default function EmptySearch({ query }) {
   return (
      <div
         className="empty-search"
         role="status"
         aria-live="polite"
      >
         <p className="empty-search__message">
            No results found for <strong>"{query}"</strong>
         </p>
      </div>
   );
}
