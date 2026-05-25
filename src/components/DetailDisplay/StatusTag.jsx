import "./StatusTag.scss";

const StatusTag = ({ label, status, isLoading, isOutOfStock }) => (
   <div>
      {label ? <h4 className="status-tag__label">{label}</h4> : null}
      <span
         className={
            isLoading
               ? "status-tag status-tag--shimmer"
               : `status-tag status-tag--${
                    isOutOfStock ? "out-stock" : "in-stock"
                 }`
         }
      >
         {isLoading ? "\u00a0" : status}
      </span>
   </div>
);

export default StatusTag;
