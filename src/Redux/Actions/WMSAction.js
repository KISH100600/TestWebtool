import * as Types from "../ActionTypes";
export const GetGRNSummary = ({ fromDate, toDate }) => ({
  type: Types.GET_GRN_SUMMARY_REQUEST,
  payload: {
    fromDate,
    toDate,
  },
});
export const ResetGRNSummary = () => ({
  type: Types.GRN_SUMMARY_RESET,
});


export const GetGDNSummary = ({ fromDate, toDate }) => ({
  type: Types.GET_GDN_SUMMARY_REQUEST,
  payload: { fromDate, toDate },
});
export const ResetGDNSummary = () => ({
  type: Types.GDN_SUMMARY_RESET,
});


export const GetStockSummary = ({ fromDate, toDate }) => ({
  type: Types.GET_STOCK_SUMMARY_REQUEST,
  payload: { fromDate, toDate },
});
export const ResetStockSummary = () => ({
  type: Types.STOCK_SUMMARY_RESET,
});


export const GetStockAging = ({ fromDate, toDate }) => ({
  type: Types.GET_STOCK_AGING_REQUEST,
  payload: { fromDate, toDate },
});
export const ResetStockAging = () => ({
  type: Types.STOCK_AGING_RESET,
});


export const GetStockLedger = ({ fromDate, toDate }) => ({
  type: Types.GET_STOCK_LEDGER_REQUEST,
  payload: { fromDate, toDate },
});
export const ResetStockLedger = () => ({
  type: Types.STOCK_LEDGER_RESET,
});


export const GetStockMovement = ({ fromDate, toDate }) => ({
  type: Types.GET_STOCK_MOVEMENT_REQUEST,
  payload: { fromDate, toDate },
});
export const ResetStockMovement = () => ({
  type: Types.STOCK_MOVEMENT_RESET,
});


export const changeGrnHeader = (headerArray) => ({
  type: Types.CHANGE_GRN_HEADER,
  payload: headerArray,
});
export const changeGdnHeader = (headerArray) => ({
  type: Types.CHANGE_GDN_HEADER,
  payload: headerArray,
});
export const changeStockHeader = (headerArray) => ({
  type: Types.CHANGE_STOCK_HEADER,
  payload: headerArray,
});

export const changeStockAgingHeader = (headerArray) => ({
  type: Types.CHANGE_STOCK_AGING_HEADER,
  payload: headerArray,
});
export const changeStockLedgerHeader = (headerArray) => ({
  type: Types.CHANGE_STOCK_LEDGER_HEADER,
  payload: headerArray,
});
export const changeStockMovementHeader = (headerArray) => ({
  type: Types.CHANGE_STOCK_MOVEMENT_HEADER,
  payload: headerArray,
});
