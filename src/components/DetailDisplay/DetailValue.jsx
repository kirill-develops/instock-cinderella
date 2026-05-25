import "./DetailValue.scss";

const DetailValue = ({
   label,
   value,
   isLoading,
   classPrefix,
   shimmerWidth = "70%",
   stacked = false,
}) => (
   <div>
      {label ? <h4 className="label">{label}</h4> : null}
      <p
         className={`${classPrefix}__value${isLoading ? ` ${classPrefix}__value--shimmer` : ""}`}
         style={
            isLoading
               ? { width: shimmerWidth, marginTop: stacked ? "3px" : undefined }
               : undefined
         }
      >
         {isLoading ? "\u00a0" : value}
      </p>
   </div>
);

export default DetailValue;
