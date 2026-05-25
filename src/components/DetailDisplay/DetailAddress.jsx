import "./DetailAddress.scss";

const DetailAddress = ({ label, warehouse, isLoading }) => (
   <div>
      {label ? <h4 className="detail-address__label">{label}</h4> : null}
      {isLoading ? (
         <p className="detail-address__value">
            <span className="detail-address--shimmer" />,{" "}
            <span className="detail-address--shimmer detail-address--shimmer-secondary" />
         </p>
      ) : (
         <p className="detail-address__value">
            {`${warehouse?.address}, `}
            <span className="detail-address__value--break">
               {`${warehouse?.city}, ${warehouse?.country}`}
            </span>
         </p>
      )}
   </div>
);

export default DetailAddress;
