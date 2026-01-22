import { INVOICE_REPORT_FAILURE, INVOICE_REPORT_REQUEST, INVOICE_REPORT_SUCCESS } from "../ActionTypes";
  const initialState = {
    error: null,
    loading: false,
    InvoiceReport: {},
  };
  function InvoiceReportReducer(state = initialState, action) {
    switch (action.type) {
      case INVOICE_REPORT_REQUEST:
        return {
          ...state,
          error: null,
          loading: true,
        };
      case INVOICE_REPORT_SUCCESS:
        return {
          ...state,
          error: null,
          loading: false,
          InvoiceReport: action.payload,
        };
      case INVOICE_REPORT_FAILURE:
        return {
          ...state,
          error: action.error,
          loading: false,
        };
  
      default:
        return state;
    }
  }
  export default InvoiceReportReducer;
  