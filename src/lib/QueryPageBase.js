import PageError from "components/PageError/PageError";
import PageHeadline from "components/PageHeadline/PageHeadline";
import { ERROR_MESSAGES } from "constants/messages";
import { Component } from "react";
import { getRequestErrorMessage } from "utils/requestUtils";

class QueryPageBase extends Component {
   constructor(props) {
      super(props);
      this.state = {
         isLoading: true,
         apiError: "",
      };
   }
   // subclass implements:
   // fetchData(id) — returns a Promise

   componentDidMount() {
      this.loadData();
   }

   componentDidUpdate(prevProps) {
      const { id: prevId } = prevProps.match.params;
      const { id: currentId } = this.props.match.params;
      if (prevId !== currentId) this.loadData();
   }

   handleBack = () => this.props.history.goBack();

   loadData = () => {
      const { id } = this.props.match.params;
      this.setState({ isLoading: true, apiError: "" });

      this.fetchData(id)
         .then((data) => {
            this.setState({ ...this.setData(data) });
         })
         .catch((err) => {
            const is404 = err?.response?.status === 404;

            this.setState({
               apiError: is404
                  ? this.fetchErrorMessage
                  : getRequestErrorMessage(err, ERROR_MESSAGES.FETCH),
            });
         })
         .finally(() => this.setState({ isLoading: false }));
   };

   renderError = () => (
      <>
         <PageHeadline
            title={"Error"}
            onBack={this.handleBack}
         />
         <PageError apiError={this.state.apiError} />
      </>
   );
}

export default QueryPageBase;
