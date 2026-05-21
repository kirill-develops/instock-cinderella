import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom";
import closeIco from "../../assets/icons/close-24px.svg";
import "./DeleteModal.scss";

const DeleteModal = ({
   toDeleteId,
   toDeleteName,
   toDeleteType,
   closingStatement,
   handleCancel,
   handleConfirm,
}) => {
   const [mounted, setMounted] = useState(false);

   useEffect(() => {
      setMounted(true);
      return () => setMounted(false);
   }, []);

   useEffect(() => {
      if (!toDeleteId) return;

      const handleKeyDown = (e) => {
         if (e.key === "Escape") handleCancel();
      };
      document.addEventListener("keydown", handleKeyDown);

      return () => document.removeEventListener("keydown", handleKeyDown);
   }, [toDeleteId, handleCancel]);

   if (!mounted || !toDeleteId) return null;

   return ReactDOM.createPortal(
      <div
         className="delete-modal-wrapper"
         onClick={handleCancel}
      >
         <div
            className="delete-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-modal-title"
         >
            <h2
               className="delete-modal__header"
               id="delete-modal-title"
            >
               {`Delete ${toDeleteName} ${toDeleteType}?`}
            </h2>
            <p className="delete-modal__body">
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
            <button
               type="button"
               onClick={handleCancel}
               className="delete-modal__close-btn"
               aria-label="Close"
            >
               <img
                  src={closeIco}
                  alt=""
                  className="delete-modal__icon"
               />
            </button>
         </div>
      </div>,
      document.body,
   );
};
export default DeleteModal;
