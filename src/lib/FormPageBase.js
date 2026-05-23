import { ERROR_MESSAGES } from "constants/messages";
import { Component } from "react";
import {
   getRequestErrorMessage,
   getServerFieldErrors,
} from "utils/requestUtils";

class FormPageBase extends Component {
   constructor(props) {
      super(props);
      this.state = {
         ...this.getInitialFields(),
         isLoading: true,
         isSubmitting: false,
         formErrors: null,
         apiError: "",
      };
   }

   handleBack = () => this.props.history.goBack();

   getInitialFields = () => ({});
   prefetchData = () => Promise.resolve(null);
   buildPayload = (state) => state;
   isFormValid = () => Object.values(this.getFieldValidity()).every(Boolean);
   submitData = () =>
      Promise.reject(
         new Error("[FormPageBase] submitData must be implemented by subclass"),
      );
   getRedirectPath = () => "/";

   // Subclass overrides — return a { fieldName: bool } map
   getFieldValidity = () => ({});

   handleApiError = (err, fallback) => {
      this.setState({ apiError: getRequestErrorMessage(err, fallback) });
   };

   handleChange = (e) => {
      this.setState({ [e.target.name]: e.target.value }, () => {
         if (this.state.formErrors) {
            this.setState({ formErrors: this.getFieldValidity(this.state) });
         }
      });
   };

   componentDidMount() {
      this.prefetchData()
         .then((patch) => {
            if (patch) this.setState({ ...patch });
         })
         .catch((err) => this.handleApiError(err, ERROR_MESSAGES.LOAD))
         .finally(() => this.setState({ isLoading: false }));
   }

   submitHandler = (event) => {
      event.preventDefault();
      this.setState({ apiError: "" });

      const validity = this.getFieldValidity();

      if (!this.isFormValid()) {
         this.setState({ formErrors: validity });
         return;
      }

      this.setState({ apiError: "", isSubmitting: true });

      const payload = this.buildPayload(this.state);

      this.submitData(payload)
         .then(() => this.props.history.push(this.getRedirectPath()))
         .catch((err) => {
            const fieldErrors = getServerFieldErrors(err);

            if (fieldErrors) {
               // 400 with field map — highlight fields exactly like client validation
               this.setState({ formErrors: fieldErrors });
            } else {
               // 404, 500, network error — show banner message
               this.handleApiError(err, ERROR_MESSAGES.SUBMIT);
            }
         })
         .finally(() => this.setState({ isSubmitting: false }));
   };
}

export default FormPageBase;
