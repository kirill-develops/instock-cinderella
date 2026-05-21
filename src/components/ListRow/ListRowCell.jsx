export default function ListRowCell({ label, className, children }) {
   return (
      <div
         role="cell"
         className={`list-row__label${className ? ` ${className}` : ""}`}
      >
         <span className="list-row__label--txt">{label}</span>
         {children}
      </div>
   );
}
