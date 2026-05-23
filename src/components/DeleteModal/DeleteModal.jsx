import React, { useEffect, useRef } from "react";
import ReactDOM from "react-dom";
import closeIco from "assets/icons/close-24px.svg";
import "./DeleteModal.scss";

const DeleteModal = ({
   toDeleteId,
   toDeleteName,
   toDeleteType,
   closingStatement,
   handleCancel,
   handleConfirm,
}) => {
   const modalRef = useRef();

   useEffect(() => {
      if (!toDeleteId) return;

      const handleKeyDown = (e) => {
         if (e.key === "Escape") handleCancel();
      };
      document.addEventListener("keydown", handleKeyDown);

      return () => document.removeEventListener("keydown", handleKeyDown);
   }, [toDeleteId, handleCancel]);

   useEffect(() => {
      if (!toDeleteId || !modalRef.current) return;

      const focusable = modalRef.current.querySelectorAll(
         'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      first?.focus();

      const trapFocus = (e) => {
         if (e.key !== "Tab") return;
         if (e.shiftKey) {
            if (document.activeElement === first) {
               e.preventDefault();
               last?.focus();
            }
         } else {
            if (document.activeElement === last) {
               e.preventDefault();
               first?.focus();
            }
         }
      };

      document.addEventListener("keydown", trapFocus);
      return () => document.removeEventListener("keydown", trapFocus);
   }, [toDeleteId]);

   if (!toDeleteId) return null;

   return ReactDOM.createPortal(
      <div
         className="delete-modal-wrapper"
         onClick={handleCancel}
      >
         <div
            ref={modalRef}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
            aria-describedby="delete-modal-body"
            className="delete-modal"
         >
            <button
               type="button"
               onClick={handleCancel}
               className="delete-modal__close-btn"
               aria-label="Close"
            >
               <img
                  src={closeIco}
                  alt=""
                  aria-hidden="true"
                  className="delete-modal__icon"
               />
            </button>
            <h2
               className="delete-modal__header"
               id="delete-modal-title"
            >
               {`Delete ${toDeleteName} ${toDeleteType}?`}
            </h2>
            <p
               id="delete-modal-body"
               className="delete-modal__body"
            >
               {`Please confirm that you’d like to delete the ${toDeleteName} ${closingStatement}. You won’t be able to undo this action.`}
            </p>
            <div className="delete-modal__buttons-block">
               <button
                  type="button"
                  onClick={handleCancel}
                  className="delete-modal__button--cancel"
               >
                  Cancel
               </button>

               <button
                  type="button"
                  onClick={() => handleConfirm(toDeleteId)}
                  className="delete-modal__button--delete"
               >
                  Delete
               </button>
            </div>
         </div>
      </div>,
      document.body,
   );
};
export default DeleteModal;
