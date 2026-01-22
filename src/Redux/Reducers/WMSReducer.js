import {
  CHANGE_GDN_HEADER,
  CHANGE_GRN_HEADER,
  CHANGE_STOCK_AGING_HEADER,
  CHANGE_STOCK_HEADER,
  CHANGE_STOCK_LEDGER_HEADER,
  CHANGE_STOCK_MOVEMENT_HEADER,
  GET_GDN_SUMMARY_REQUEST,
  GET_GDN_SUMMARY_RESPONSE,
  GET_GRN_SUMMARY_REQUEST,
  GET_GRN_SUMMARY_RESPONSE,
  GET_STOCK_AGING_REQUEST,
  GET_STOCK_AGING_RESPONSE,
  GET_STOCK_LEDGER_REQUEST,
  GET_STOCK_LEDGER_RESPONSE,
  GET_STOCK_MOVEMENT_REQUEST,
  GET_STOCK_MOVEMENT_RESPONSE,
  GET_STOCK_SUMMARY_REQUEST,
  GET_STOCK_SUMMARY_RESPONSE,
  WMS_FAILURE,
} from "../ActionTypes";
const initialState = {
  error: null,
  loading: false,
  grnSummaryData: [],
  grnHeaderData: [
    { label: "Transaction Reference", key: "transactionRef", status: true },
    { label: "GRN Date", key: "grnDate", status: true, date: true },
    { label: "GRN No", key: "grnNo", status: true },
    { label: "Customer Order no", key: "orderNo", status: true },
    { label: "Truck/Container No", key: "truckNo", status: true },
    {
      label: "UnStuffing Date",
      key: "unStuffingDate",
      status: true,
      date: true,
    },
    { label: "No Of SKU", key: "noOfSku", status: true },
    { label: "Quantity Shipped", key: "shippedQty", status: true },
    { label: "Quantity Received", key: "receivedQty", status: true },
    { label: "Weight(KG)", key: "weight", status: true },
    { label: "Volume(CBM)", key: "volume", status: true },
    { label: "Value(AED)", key: "valueOfGoods", status: true },
    { label: "Variance in Qty", key: "varianceInQty", status: true },
    { label: "Action", key: "action", status: true },
  ],
  stockSummaryData: [],
  stockHeaderData: [
    { label: "WH Code", key: "warehouseCode", status: true },
    { label: "CUS Code", key: "customerCode", status: true },
    { label: "Item Code", key: "itemCode", status: true },
    { label: "Item Name", key: "itemName", status: true },
    { label: "EAN Code", key: "eanCode", status: true },
    { label: "Group", key: "group", status: true },
    { label: "Storage Area", key: "storageArea", status: true },
    { label: "On Hand", key: "onHand", status: true },
    { label: "Allocated", key: "allocated", status: true },
    { label: "Damage", key: "damaged", status: true },
    { label: "Hold", key: "hold", status: true },
    { label: "Stock Reserved", key: "reserved", status: true },
    { label: "Stock Available", key: "available", status: true },
  ],
  gdnSummaryData: [],
  gdnHeaderData: [
    { label: "Transaction Reference", key: "transactionRef", status: true },
    { label: "GDN Date", key: "gdnDate", status: true, date: true },
    { label: "GDN No", key: "gdnNo", status: true },
    { label: "Customer Order no", key: "orderNo", status: true },
    { label: "Container Type", key: "containerType", status: true },
    { label: "Truck/Container No", key: "truckNo", status: true },
    { label: "Stuffing Date", key: "stuffingDate", status: true, date: true },
    { label: "No Of SKU", key: "noOfSku", status: true },
    { label: "Quantity Ordered", key: "orderedQty", status: true },
    { label: "Quantity Dispatched", key: "dispatchedQty", status: true },
    { label: "Weight(KG)", key: "weight", status: true },
    { label: "Volume(CBM)", key: "volume", status: true },
    { label: "Value(AED)", key: "valueOfGoods", status: true },
    { label: "Variance in Qty", key: "varianceInQty", status: true },
  ],

  stockMovementData: [],
  stockMovementHeaderData: [
    {
      label: "No.",
      key: "no",
      status: true,
    },
    {
      label: "Warehouse",
      key: "warehouse",
      status: true,
    },
    {
      label: "SKU Code",
      key: "skuCode",
      status: true,
    },
    {
      label: "SKU Desc.",
      key: "skuDesc",
      status: true,
    },
    {
      label: "Pack Code",
      key: "packCode",
      status: true,
    },
    {
      label: "Trans Type",
      key: "transType",
      status: true,
    },
    {
      label: "Trans Date",
      key: "transDate",
      date: true,
      status: true,
    },
    {
      label: "Trans Ref",
      key: "transRef",
      status: true,
    },
    {
      label: "UOM",
      key: "uom",
      status: true,
    },
    {
      label: "QTY",
      key: "qty",
      status: true,
    },
    {
      label: "PCB",
      key: "pcb",
      status: true,
    },
    {
      label: "QTY Pcs",
      key: "qtyPcs",
      status: true,
    },
    {
      label: "Vol (CBM)",
      key: "volCbm",
      status: true,
    },
    {
      label: "In Ref",
      key: "inRef",
      status: true,
    },
    {
      label: "In Date",
      key: "inDate",
      status: true,
    },
    {
      label: "Batch No",
      key: "batchNo",
      status: true,
    },
    {
      label: "Supplier Name",
      key: "supplierName",
      status: true,
    },
    {
      label: "PO Ref",
      key: "poRef",
      status: true,
    },
    {
      label: "Consignee Name",
      key: "consigneeName",
      status: true,
    },
    {
      label: "LPO Ref",
      key: "lpoRef",
      status: true,
    },
    {
      label: "Movement Type",
      key: "movementType",
      status: true,
    },
    {
      label: "Unit Price",
      key: "unitPrice",
      status: true,
    },
    {
      label: "Value Of Goods",
      key: "valueOfGoods",
      status: true,
    },
  ],

  stockLedgerData: [],
  stockLedgerHeaderData: [
    { label: "Transaction Reference", key: "transactionRef", status: true },
    { label: "GDN Date", key: "gdnDate", status: true, date: true },
    { label: "GDN No", key: "gdnNo", status: true },
    { label: "Customer Order no", key: "orderNo", status: true },
    { label: "Container Type", key: "containerType", status: true },
    { label: "Truck/Container No", key: "truckNo", status: true },
    { label: "Stuffing Date", key: "stuffingDate", status: true, date: true },
    { label: "No Of SKU", key: "noOfSku", status: true },
    { label: "Quantity Ordered", key: "orderedQty", status: true },
    { label: "Quantity Dispatched", key: "dispatchedQty", status: true },
    { label: "Weight(KG)", key: "weight", status: true },
    { label: "Volume(CBM)", key: "volume", status: true },
    { label: "Value(AED)", key: "valueOfGoods", status: true },
    { label: "Variance in Qty", key: "varianceInQty", status: true },
  ],

  stockAgingData: [],
  stockAgingHeaderData: [
    {
      label: "No.",
      key: "no",
      status: true,
    },
    {
      label: "Warehouse Code",
      key: "warehouse",
      status: true,
    },
    {
      label: "Location Code",
      key: "locationCode",
      status: true,
    },
    {
      label: "Customer Code",
      key: "customerCode",
      status: true,
    },
    {
      label: "Customer Name",
      key: "customerName",
      status: true,
    },
    {
      label: "Sku Code",
      key: "skuCode",
      status: true,
    },
    {
      label: "Sku Name",
      key: "skuName",
      status: true,
    },
    {
      label: "Sku Pack",
      key: "skuPack",
      status: true,
    },
    {
      label: "Total Stock Qty(Pcs)",
      key: "totalStockpcs",
      status: true,
    },
    {
      label: "Total Stock Volume(Cbm)",
      key: "totalStockcbm",
      status: true,
    },
    {
      label: "Total Stock Value",
      key: "totalStockvalue",
      status: true,
    },
    {
      label: "Qty(Pcs) 0-30 days",
      key: "pcs30",
      status: true,
    },
    {
      label: "Volume(Cbm) 0-30 days",
      key: "cbm30",
      status: true,
    },
    {
      label: "Value 0-30 days",
      key: "value30",
      status: true,
    },
    {
      label: "Qty(Pcs) 31-60 days",
      key: "pcs60",
      status: true,
    },
    {
      label: "Volume(Cbm) 31-60 days",
      key: "cbm60",
      status: true,
    },
    {
      label: "Value 31-60 days",
      key: "value60",
      status: true,
    },
    {
      label: "Qty(Pcs) 61-90 days",
      key: "pcs90",
      status: true,
    },
    {
      label: "Volume(Cbm) 61-90 days",
      key: "cbm90",
      status: true,
    },
    {
      label: "Value 61-90 days",
      key: "value90",
      status: true,
    },
    {
      label: "Qty(Pcs) 91-120 days",
      key: "pcs120",
      status: true,
    },
    {
      label: "Volume(Cbm) 91-120 days",
      key: "cbm120",
      status: true,
    },
    {
      label: "Value 91-120 days",
      key: "value120",
      status: true,
    },
    {
      label: "Qty(Pcs) 121-150 days",
      key: "pcs150",
      status: true,
    },
    {
      label: "Volume(Cbm) 121-150 days",
      key: "cbm150",
      status: true,
    },
    {
      label: "Value 121-150 days",
      key: "value150",
      status: true,
    },
    {
      label: "Qty(Pcs) 151-180 days",
      key: "pcs180",
      status: true,
    },
    {
      label: "Volume(Cbm) 151-180 days",
      key: "cbm180",
      status: true,
    },
    {
      label: "Value 151-180 days",
      key: "value180",
      status: true,
    },
    {
      label: "Qty(Pcs) 181-210 days",
      key: "pcs210",
      status: true,
    },
    {
      label: "Volume(Cbm) 181-210 days",
      key: "cbm210",
      status: true,
    },
    {
      label: "Value 181-210 days",
      key: "value210",
      status: true,
    },
    {
      label: "Qty(Pcs) 211-240 days",
      key: "pcs240",
      status: true,
    },
    {
      label: "Volume(Cbm) 211-240 days",
      key: "cbm240",
      status: true,
    },
    {
      label: "Value 211-240 days",
      key: "value240",
      status: true,
    },
    {
      label: "Qty(Pcs) 241-270 days",
      key: "pcs270",
      status: true,
    },
    {
      label: "Volume(Cbm) 241-270 days",
      key: "cbm270",
      status: true,
    },
    {
      label: "Value 241-270 days",
      key: "value270",
      status: true,
    },
    {
      label: "Qty(Pcs) 271-300 days",
      key: "pcs300",
      status: true,
    },
    {
      label: "Volume(Cbm) 271-300 days",
      key: "cbm300",
      status: true,
    },
    {
      label: "Value 271-300 days",
      key: "value300",
      status: true,
    },
    {
      label: "Qty(Pcs) 301-330 days",
      key: "pcs330",
      status: true,
    },
    {
      label: "Volume(Cbm) 301-330 days",
      key: "cbm330",
      status: true,
    },
    {
      label: "Value 301-330 days",
      key: "value330",
      status: true,
    },
    {
      label: "Qty(Pcs) 331-360 days",
      key: "pcs360",
      status: true,
    },
    {
      label: "Volume(Cbm) 331-360 days",
      key: "cbm360",
      status: true,
    },
    {
      label: "Value 331-360 days",
      key: "value360",
      status: true,
    },
    {
      label: "Qty(Pcs) Over 360 days",
      key: "abovePcs360",
      status: true,
    },
    {
      label: "Volume(Cbm) Over 360 days",
      key: "aboveCbm360",
      status: true,
    },
    {
      label: "Value Over 360 days",
      key: "aboveValue360",
      status: true,
    },
  ],
};
function WMSReducer(state = initialState, action) {
  switch (action.type) {
    case GET_GRN_SUMMARY_RESPONSE:
      return {
        ...state,
        grnSummaryData: action.payload,
        loading: false,
      };
    case GET_GRN_SUMMARY_REQUEST:
      return {
        ...state,
        grnSummaryData: [],
        loading: true,
      };
    case GET_GDN_SUMMARY_RESPONSE:
      return {
        ...state,
        gdnSummaryData: [...state.gdnSummaryData, ...action.payload],

        loading: false,
      };
    case GET_GDN_SUMMARY_REQUEST:
      return {
        ...state,
        gdnSummaryData: [],
        loading: true,
      };
    case GET_STOCK_SUMMARY_RESPONSE:
      return {
        ...state,
        stockSummaryData: action.payload,
        loading: false,
      };
    case GET_STOCK_SUMMARY_REQUEST:
      return {
        ...state,
        stockSummaryData: [],
        loading: true,
      };
    case GET_STOCK_AGING_RESPONSE:
      return {
        ...state,
        stockAgingData: action.payload,
        loading: false,
      };
    case GET_STOCK_AGING_REQUEST:
      return {
        ...state,
        stockAgingData: [],
        loading: true,
      };
    case GET_STOCK_LEDGER_RESPONSE:
      return {
        ...state,
        stockLedgerData: action.payload,
        loading: false,
      };
    case GET_STOCK_LEDGER_REQUEST:
      return {
        ...state,
        stockLedgerData: [],
        loading: true,
      };
    case GET_STOCK_MOVEMENT_RESPONSE:
      return {
        ...state,
        stockMovementData: action.payload,
        loading: false,
      };
    case GET_STOCK_MOVEMENT_REQUEST:
      return {
        ...state,
        stockMovementData: [],
        loading: true,
      };
    case WMS_FAILURE:
      return {
        ...state,
        loading: false,
      };
    case CHANGE_GRN_HEADER:
      return {
        ...state,
        grnHeaderData: action.payload,
      };
    case CHANGE_GDN_HEADER:
      return {
        ...state,
        gdnHeaderData: action.payload,
      };
    case CHANGE_STOCK_HEADER:
      return {
        ...state,
        stockHeaderData: action.payload,
      };
    case CHANGE_STOCK_AGING_HEADER:
      return {
        ...state,
        stockAgingHeaderData: action.payload,
      };
    case CHANGE_STOCK_LEDGER_HEADER:
      return {
        ...state,
        stockLedgerHeaderData: action.payload,
      };
    case CHANGE_STOCK_MOVEMENT_HEADER:
      return {
        ...state,
        stockMovementHeaderData: action.payload,
      };
    default:
      return state;
  }
}
export default WMSReducer;
