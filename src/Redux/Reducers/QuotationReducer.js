import {
  QUOTATION_REQUEST,
  QUOTATION_SUCCESS,
  QUOTATION_FAILURE,
  QUOTATION_RESET,
  QUOTATION_FILTER_SUCCESS,
} from "../ActionTypes";
const initialState = {
  error: null,
  loading: false,
  quotationList: [],
  quotationHeaderData: [
    { label: "Quotation No", key: "enquiryNo", status: true },
    {
      label: "Origin",
      key: "origin",
      status: true,
      country: true,
      countryCodeKey: "originCountry",
    },
    {
      label: "Destination",
      key: "destination",
      status: true,
      country: true,
      countryCodeKey: "destinationCountry",
    },
    {
      label: "Service",
      key: "serviceType",
      status: true,
    },
    {
      label: "Weight",
      key: "grossWeightKgs",
      status: true,
    },
    {
      label: "Volume",
      key: "volumeInWeight",
      status: true,
    },
    {
      label: "TOS",
      key: "tos",
      status: true,
    },
    { label: "Rate  Validity", key: "validUpto", status: true, date: true },
    // { label: "Action", key: "action", status: true },
    { label: "Status", key: "status", status: true, batch: true },
  ],
  statusWiseCount: {
    all: "0",
    active: "0",
    booked: "0",
    expired: "0",
    requested: "0",
  },
};
function QuotationReducer(state = initialState, action) {
  switch (action.type) {
    case QUOTATION_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case QUOTATION_SUCCESS:
      return {
        ...state,
        error: null,
        quotationList: action.payload.enquiries || [],
        filteredQuotationList: action.payload.enquiries || [],
        statusWiseCount: action.payload.statusWiseCount,
        loading: false,
      };
    case QUOTATION_FILTER_SUCCESS:
      return {
        ...state,
        error: null,
        filteredQuotationList: action.payload,
        loading: false,
      };
    case QUOTATION_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };
    case QUOTATION_RESET:
      return {
        ...state,
        error: action.error,
        loading: false,
        quotationList: [],
        statusWiseCount: initialState.statusWiseCount,
      };

    default:
      return state;
  }
}
export default QuotationReducer;
