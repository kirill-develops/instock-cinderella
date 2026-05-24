import React from "react";
import SkeletonTable from "components/SkeletonTable/SkeletonTable";
import "./SkeletonView.scss";

// ─── Primitives ───────────────────────────────────────────────────────────────

const SkeletonField = ({ tall = false, radio = false }) => (
   <div className="skeleton-form__field">
      <div className="skeleton-form__label" />
      {radio ? (
         <div className="skeleton-form__radio-group">
            <div className="skeleton-form__radio-option" />
            <div className="skeleton-form__radio-option" />
         </div>
      ) : (
         <div
            className={`skeleton-form__input${tall ? " skeleton-form__input--tall" : ""}`}
         />
      )}
   </div>
);

const SkeletonDetailField = ({ chip = false, short = false }) => (
   <div className="skeleton-form__detail-field">
      <div className="skeleton-form__detail-label" />
      {chip ? (
         <div className="skeleton-form__detail-chip" />
      ) : (
         <>
            <div className="skeleton-form__detail-value" />
            {short && (
               <div className="skeleton-form__detail-value skeleton-form__detail-value--short" />
            )}
         </>
      )}
   </div>
);

// ─── Sub-skeletons ────────────────────────────────────────────────────────────

const SkeletonHeader = ({ type }) => (
   <div className={`skeleton-form__header skeleton-form__header--${type}`}>
      {type !== "list" && <div className="skeleton-form__back" />}
      <div className="skeleton-form__title" />
      {type === "list" && (
         <div className="skeleton-form__actions">
            <div className="skeleton-form__search" />
            <div className="skeleton-form__cta-button" />
         </div>
      )}
      {type === "detail" && <div className="skeleton-form__edit-button" />}
   </div>
);

const SkeletonInventoryInfoPanel = () => (
   <div className="skeleton-form__detail-card">
      <div className="skeleton-form__detail-column">
         <SkeletonDetailField short />
         <SkeletonDetailField />
      </div>
      <div className="skeleton-form__detail-column skeleton-form__detail-column--border">
         <div className="skeleton-form__detail-row">
            <SkeletonDetailField chip />
            <SkeletonDetailField />
         </div>
         <SkeletonDetailField />
      </div>
   </div>
);

const SkeletonWarehouseInfoPanel = () => (
   <div className="skeleton-form__warehouse-info">
      <div className="skeleton-form__warehouse-col">
         <SkeletonDetailField short />
      </div>
      <div className="skeleton-form__warehouse-group">
         <div className="skeleton-form__warehouse-col">
            <SkeletonDetailField short />
         </div>
         <div className="skeleton-form__warehouse-col">
            <SkeletonDetailField short />
         </div>
      </div>
   </div>
);

const FORM_CARDS = {
   inventory: [
      [{ tall: false }, { tall: true }, { tall: false }],
      [{ radio: true }, { tall: false }, { tall: false }],
   ],
   warehouse: [
      [{}, {}, {}, {}],
      [{}, {}, {}, {}],
   ],
};

const SKELETON_TABLE_CONFIGS = {
   "inventory-list": {
      rows: 6,
      columns: 6,
      flexWeights: [1, 0.8, 0.9, 0.6, 0.8, 0.5],
   },
   "warehouse-list": {
      rows: 6,
      columns: 5,
      flexWeights: [0.8, 1, 0.9, 1.1, 0.5],
   },
   "warehouse-detail": { rows: 6, columns: 5, flexWeights: [1, 1, 1, 1, 0.5] },
};

const SkeletonForm = ({ variant }) => {
   const [card1, card2] = FORM_CARDS[variant];
   return (
      <>
         <div className="skeleton-form__body">
            <div className="skeleton-form__card">
               <div className="skeleton-form__section-title" />
               {card1.map((props, i) => (
                  <SkeletonField
                     key={i}
                     {...props}
                  />
               ))}
            </div>
            <div className="skeleton-form__card skeleton-form__card--border">
               <div className="skeleton-form__section-title" />
               {card2.map((props, i) => (
                  <SkeletonField
                     key={i}
                     {...props}
                  />
               ))}
            </div>
         </div>
         <div className="skeleton-form__buttons">
            <div className="skeleton-form__button" />
            <div className="skeleton-form__button skeleton-form__button--primary" />
         </div>
      </>
   );
};

// ─── Config map ───────────────────────────────────────────────────────────────

const SKELETON_CONFIGS = {
   "inventory-list": { header: "list", body: "table" },
   "warehouse-list": { header: "list", body: "table" },
   "inventory-detail": { header: "detail", body: "info-inventory" },
   "warehouse-detail": { header: "detail", body: "info-warehouse-table" },
   "inventory-form": { header: "form", body: "form-inventory" },
   "warehouse-form": { header: "form", body: "form-warehouse" },
};

// ─── Assembler ────────────────────────────────────────────────────────────────

function SkeletonView({ variant }) {
   const config = SKELETON_CONFIGS[variant];

   if (!config) {
      console.warn(`[SkeletonView] Unknown variant: "${variant}"`);
      return null;
   }

   const tableConfig = SKELETON_TABLE_CONFIGS[variant];

   return (
      <div className="skeleton-form">
         <SkeletonHeader type={config.header} />
         {config.body === "info-inventory" && <SkeletonInventoryInfoPanel />}
         {config.body === "info-warehouse-table" && (
            <>
               <SkeletonWarehouseInfoPanel />
               <SkeletonTable {...tableConfig} />
            </>
         )}
         {config.body === "table" && <SkeletonTable {...tableConfig} />}
         {config.body === "form-inventory" && (
            <SkeletonForm variant="inventory" />
         )}
         {config.body === "form-warehouse" && (
            <SkeletonForm variant="warehouse" />
         )}
      </div>
   );
}

export default SkeletonView;
