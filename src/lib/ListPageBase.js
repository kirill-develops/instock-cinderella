import { getRequestErrorMessage } from "utils/requestUtils";
import QueryPageBase from "./QueryPageBase";
import { ERROR_MESSAGES } from "constants/messages";

class ListPageBase extends QueryPageBase {
   constructor(props) {
      super(props);
      this._searchTimer = null;

      this.state = {
         ...this.state,
         dataArr: [],
         searchQuery: "",
         searchInput: "",
         toDeleteId: "",
         toDeleteName: "",
         sortConfig: { key: "", isAscending: true },
      };
   }
   // subclasses implement these:
   // fetchData(id)         — returns a Promise
   // getSortableValue(obj, key) — optional, defaults to obj[key]

   setDataArray = (arr) => ({ dataArr: arr });
   getDataArray = (state) => state.dataArr;

   setData = (data) => {
      clearTimeout(this._searchTimer);
      return {
         ...this.setDataArray(data),
         searchInput: "",
         searchQuery: "",
      };
   };

   filterData = (arr, query) => arr;

   getFilteredArray = () => {
      const arr = this.getDataArray(this.state);
      const query = this.state.searchQuery?.trim().toLowerCase();

      if (!query) return arr;

      return this.filterData(arr, query);
   };

   handleSearch = (e) => {
      const value = e.target.value;

      this.setState({ searchInput: value });

      clearTimeout(this._searchTimer);

      if (!value) {
         this.setState({ searchQuery: "" });
         return;
      }

      this._searchTimer = setTimeout(() => {
         this.setState({ searchQuery: value });
      }, 300);
   };

   get isSearchEmpty() {
      const { isLoading, searchQuery } = this.state;
      return (
         !isLoading && !!searchQuery && this.getFilteredArray().length === 0
      );
   }

   componentWillUnmount() {
      clearTimeout(this._searchTimer);
      super.componentWillUnmount?.();
   }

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
            ...this.setDataArray(sorted),
            sortConfig: { key: header.key, isAscending },
         };
      });
   };
}

export default ListPageBase;
