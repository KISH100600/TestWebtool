import { INVOICE_DOWNLOAD_FAILURE, INVOICE_DOWNLOAD_REQUEST, INVOICE_DOWNLOAD_SUCCESS } from '../ActionTypes'
const initialState = {
  error: null,
  loading: false,
  Invoice: {},
};
function InvoiceDownloadReducer(state = initialState, action) {
  switch (action.type) {
   
    case INVOICE_DOWNLOAD_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case INVOICE_DOWNLOAD_SUCCESS:
      return {
        ...state,
        error: null,
        loading: false,
        Invoice: action.payload,
      };
    case INVOICE_DOWNLOAD_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };
    
    default:
      return state;
  }
}
export default InvoiceDownloadReducer;