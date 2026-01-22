import {
  DSR_REPORT_REQUEST,
  DSR_REPORT_SUCCESS,
  DSR_REPORT_FAILURE,
  RESET_DSR,
  DSR_DELETE_SCHEDULE_SUCCESS,
} from "../ActionTypes";

const initalDsrHeaderData = [
  {
    label: "Shipment ID",
    key: "shipment",
    status: true,
  },
  {
    label: "Order No",
    key: "orderNo",
    status: true,
  },
  {
    label: "Service",
    key: "serviceType",
    status: true,
  },
  {
    label: "Origin",
    key: "origin",
    country: true,
    countryCodeKey: "originCountryCode",
    status: true,
  },
  {
    label: "Destination",
    key: "destination",
    country: true,
    countryCodeKey: "destinationCountryCode",
    status: true,
  },
  {
    label: "ETD",
    key: "estimatedDeparture",
    date: true,
    status: true,
  },
  {
    label: "ATD",
    key: "actualDeparture",
    date: true,
    status: true,
  },
  {
    label: "ETA",
    key: "estimatedArrival",
    date: true,
    status: true,
  },
  {
    label: "ATA",
    key: "actualArrival",
    date: true,
    status: true,
  },
  {
    label: "Status",
    key: "status",
    batch: true,
    status: true,
  },
  {
    label: "HS Code",
    key: "hsCode",
    status: true,
  },
  {
    label: "Notify",
    key: "notify",
    status: true,
  },

  {
    label: "Billing",
    key: "billing",
    status: true,
  },
  {
    label: "Shipper",
    key: "shipper",
    status: true,
  },
  {
    label: "TOS Name",
    key: "tosName",
    status: true,
  },
  {
    label: "Cargo Type",
    key: "cargoType",
    status: true,
  },
  {
    label: "Consignee",
    key: "consignee",
    status: true,
  },
  {
    label: "HBL Number",
    key: "hblNumber",
    status: true,
  },
  {
    label: "No Of Units",
    key: "noOfUnits",
    status: true,
  },
  {
    label: "Booked Date",
    key: "bookedDate",
    status: true,
    date: true,
  },
  {
    label: "Pickup Date",
    key: "pickupDate",
    status: true,
    date: true,
  },
  {
    label: "Shipment Id",
    key: "shipmentid",
    status: true,
  },
  {
    label: "Booking Date",
    key: "bookingDate",
    status: true,
    date: true,
  },
  {
    label: "Cargo Pickup",
    key: "cargoPickup",
    status: true,
  },
  {
    label: "Package Type",
    key: "packageType",
    status: true,
  },
  {
    label: "Total Volume",
    key: "totalVolume",
    status: true,
  },
  {
    label: "Total Weight",
    key: "totalWeight",
    status: true,
  },
  {
    label: "Door Delivery",
    key: "doorDelivery",
    status: true,
  },
  {
    label: "Cargo ReadyDate",
    key: "cargoReadyDate",
    status: true,
    date: true,
  },
  {
    label: "No Of Containers",
    key: "noOfContainers",
    status: true,
  },

  {
    label: "Container Number",
    key: "containerNumber",
    status: true,
  },
  {
    label: "Origin Country Code",
    key: "originCountryCode",
    status: true,
  },
  {
    label: "Commodity Description",
    key: "commodityDescription",
    status: true,
  },
  {
    label: "Destination Country Code",
    key: "destinationCountryCode",
    status: true,
  },
];

const initialState = {
  error: null,
  loading: false,
  dsrData: [],
  dsrHeaderData: initalDsrHeaderData,
  dsrUserColumns: [],
  dsrTriggerData: null,
};

function DsrReportReducer(state = initialState, action) {
  switch (action.type) {
    case DSR_REPORT_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        dsrHeaderData: initalDsrHeaderData,
        dsrData: [],
        dsrUserColumns: [],
      };
    case DSR_REPORT_SUCCESS:
      return {
        ...state,
        error: null,
        dsrHeaderData: state.dsrHeaderData.map((item) => ({
          ...item,
          status: action.payload.userColumns
            ? action.payload.userColumns.some(
                (userColumnItem) => userColumnItem.toString() == item.key
              )
            : true,
        })),
        dsrUserColumns: action.payload.userColumns,
        dsrTriggerData: action.payload.userTrigger?.length
          ? action.payload.userTrigger[0]
          : null,
        dsrData: action.payload.data,
        loading: false,
      };
    case DSR_DELETE_SCHEDULE_SUCCESS:
      return {
        ...state,
        dsrTriggerData: null,
      };
    case DSR_REPORT_FAILURE:
      return {
        ...state,
        error: action.error,
        loading: false,
      };
    case RESET_DSR:
      return {
        ...state,
        dsrData: [],
        dsrHeaderData: initalDsrHeaderData,
        dsrUserColumns: [],
      };
    default:
      return state;
  }
}
export default DsrReportReducer;
