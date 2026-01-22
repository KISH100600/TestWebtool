import {
  POMS_PURCHASE_ORDER_HEADER,
  POMS_SUPPLIER_HEADER,
  POMS_COUNTRY_HEADER,
  POMS_PRODUCT_HEADER,
  POMS_COUNTRY_DATA_FAILIURE,
  POMS_COUNTRY_DATA_REQUEST,
  POMS_COUNTRY_DATA_RESPONSE,
  POMS_PO_DATA_FAILIURE,
  POMS_PO_DATA_REQUEST,
  POMS_PO_DATA_RESPONSE,
  POMS_PRODUCT_DATA_FAILIURE,
  POMS_PRODUCT_DATA_REQUEST,
  POMS_PRODUCT_DATA_RESPONSE,
  POMS_REMOVE_BOOKING,
  POMS_SELECT_BOOKING,
  POMS_SUPPLIER_DATA_FAILIURE,
  POMS_SUPPLIER_DATA_REQUEST,
  POMS_SUPPLIER_DATA_RESPONSE,
  POMS_VIEW_BOOKING_BOOKING_RESPONSE,
} from "../ActionTypes";

const initialState = {
  error: null,
  loading: false,
  poData: [],
  poHeaderData: [
    {
      label: "Order No",
      key: "name",
      status: true,
      accordionKey: true,
    },
    { label: "Order Date", key: "orderDate", status: true, date: true },
    { label: "Supplier Name", key: "supplierName", status: true },
    { label: "Ordered", key: "total", status: true },
    { label: "Pending", key: "pendingCount", status: true },
    { label: "In Transit", key: "inTransitCount", status: true },
    { label: "Delivered", key: "closedCount", status: true },
    { label: "Origin", key: "pomsOrigin", status: true },
    { label: "Destination", key: "pomsDestination", status: true },
    { label: "Action", key: "action", status: true },
  ],

  supplierData: [],
  supplierHeaderData: [
    { label: "Supplier Name", key: "name", status: true, accordionKey: true },
    { label: "Ordered", key: "total", status: true },
    { label: "Pending", key: "pendingCount", status: true },
    { label: "In Transit", key: "inTransitCount", status: true },
    { label: "Delivered", key: "closedCount", status: true },
  ],

  countryData: [],
  countryHeaderData: [
    { label: "Country", key: "name", status: true, accordionKey: true },
    { label: "Ordered", key: "total", status: true },
    { label: "Pending", key: "pendingCount", status: true },
    { label: "In Transit", key: "inTransitCount", status: true },
    { label: "Delivered", key: "closedCount", status: true },
    { label: "Action", key: "action", status: true },
  ],

  productsData: [],
  productsHeaderData: [
    { label: "Product Name", key: "name", status: true },
    { label: "Ordered", key: "total", status: true },
    { label: "Pending", key: "pendingCount", status: true },
    { label: "In Transit", key: "inTransitCount", status: true },
    { label: "Delivered", key: "closedCount", status: true },
    { label: "Origin", key: "pomsOrigin", status: true },
    { label: "Destination", key: "pomsDestination", status: true },
    { label: "Action", key: "action", status: true },
  ],

  selectedPOMSBooking: null,
  selectedPOMSBookingData: [],
};

function POMSReducer(state = initialState, action) {
  switch (action.type) {
    case POMS_SELECT_BOOKING:
      return {
        ...state,
        // selectedPOMSBooking: action.payload,
        loading: true,
      };
    case POMS_REMOVE_BOOKING:
      return {
        ...state,
        selectedPOMSBooking: null,
        selectedPOMSBookingData: [],
      };
    case POMS_VIEW_BOOKING_BOOKING_RESPONSE:
      return {
        ...state,
        selectedPOMSBookingData: action.payload,
        selectedPOMSBooking: action.payload.length
          ? action.payload[0].shipmentHeader
          : [],
        loading: false,
      };
    case POMS_PO_DATA_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case POMS_PO_DATA_RESPONSE:
      return {
        ...state,
        poData: action.payload,
        loading: false,
      };

    case POMS_PO_DATA_FAILIURE:
      return {
        ...state,
        poData: [],
        loading: false,
      };
    case POMS_SUPPLIER_DATA_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case POMS_SUPPLIER_DATA_RESPONSE:
      return {
        ...state,
        supplierData: action.payload,
        loading: false,
      };

    case POMS_SUPPLIER_DATA_FAILIURE:
      return {
        ...state,
        supplierData: [],
        loading: false,
      };
    case POMS_COUNTRY_DATA_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case POMS_COUNTRY_DATA_RESPONSE:
      return {
        ...state,
        countryData: action.payload,
        loading: false,
      };

    case POMS_COUNTRY_DATA_FAILIURE:
      return {
        ...state,
        countryData: [],
        loading: false,
      };
    case POMS_PRODUCT_DATA_REQUEST:
      return {
        ...state,
        error: null,
        loading: true,
      };
    case POMS_PRODUCT_DATA_RESPONSE:
      return {
        ...state,
        productsData: action.payload,
        loading: false,
      };

    case POMS_PRODUCT_DATA_FAILIURE:
      return {
        ...state,
        productsData: [],
        loading: false,
      };
    // case CHANGE_POMS_HEADER:
    //   try {
    //     const { file, headerArray } = action.payload || {};
    //     if (file === "PurchaseOrders") return { ...state, poHeaderData: headerArray };
    //     if (file === "Suppliers") return { ...state, supplierHeaderData: headerArray };
    //     if (file === "Country") return { ...state, countryHeaderData: headerArray };
    //     if (file === "Shipments" || file === "Products") return { ...state, productsHeaderData: headerArray };
    //   } catch (e) {}
    //   return state;
    case POMS_PURCHASE_ORDER_HEADER:
      return {
        ...state,
        poHeaderData: action.payload,
      };
    case POMS_SUPPLIER_HEADER:
      return {
        ...state,
        supplierHeaderData: action.payload,
      };
    case POMS_COUNTRY_HEADER:
      return {
        ...state,
        countryHeaderData: action.payload,
      };
    case POMS_PRODUCT_HEADER:
      return {
        ...state,
        productsHeaderData: action.payload,
      };

    default:
      return state;
  }
}
export default POMSReducer;
