import { getRequestErrorMessage } from "utils/requestUtils";
import QueryPageBase from "./QueryPageBase";
import { ERROR_MESSAGES } from "constants/messages";

class ListPageBase extends QueryPageBase {
   // subclasses implement these:
   // fetchData(id)         — returns a Promise
   // getDataArray(state)   — returns the array to sort
   // setDataArray(arr)     — returns partial state to set
   // getSortableValue(obj, key) — optional, defaults to obj[key]

   setData = (data) => this.setDataArray(data);

   toggleModal = (id, name, triggerEl = null) => {
      this._deleteTrigger = triggerEl;
      this.setState({ toDeleteId: id, toDeleteName: name });
      document.body.style.overflow = "hidden";
   };

   resetDelete = () => {
      this.setState({ toDeleteId: "", toDeleteName: "" });
      document.body.style.overflow = "";
      this._deleteTrigger?.focus();
      this._deleteTrigger = null;
   };

   // subclass overrides this to call the right delete API
   performDelete = (id) =>
      Promise.reject(
         new Error(
            "[ListPageBase] performDelete must be implemented by subclass",
         ),
      );

   handleConfirm = (id) => {
      this.performDelete(id)
         .then(() => {
            this.resetDelete();
            this.loadData();
         })
         .catch((err) => {
            this.setState({
               apiError: getRequestErrorMessage(err, ERROR_MESSAGES.DELETE),
            });
            this.resetDelete();
         });
   };

   getSortableValue = (obj, key) => obj[key] || "";

   handleSort = (header) => {
      if (!header.key) return;

      this.setState((prevState) => {
         const isSameKey = prevState.sortConfig.key === header.key;
         const isAscending = isSameKey
            ? !prevState.sortConfig.isAscending
            : true;

         const sorted = [...this.getDataArray(prevState)].sort((a, b) => {
            const aRaw = this.getSortableValue(a, header.key);
            const bRaw = this.getSortableValue(b, header.key);

            // ✅ numeric detection — if both values are numeric, sort as numbers
            const aNum = Number(aRaw);
            const bNum = Number(bRaw);
            const bothNumeric = !isNaN(aNum) && !isNaN(bNum) && aRaw !== "";

            if (bothNumeric) {
               return isAscending ? aNum - bNum : bNum - aNum;
            }

            const aValue = String(aRaw).toLowerCase();
            const bValue = String(bRaw).toLowerCase();
            if (aValue < bValue) return isAscending ? -1 : 1;
            if (aValue > bValue) return isAscending ? 1 : -1;
            return 0;
         });

         return {
            ...this.setDataArray(sorted, prevState),
            sortConfig: { key: header.key, isAscending },
         };
      });
   };
}

export default ListPageBase;
