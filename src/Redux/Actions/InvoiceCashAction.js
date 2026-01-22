import * as Types from "../ActionTypes";
export const InvoiceCashAction = ({payloadForCash}) => ({
  type: Types.INVOICE_CASH_REQUEST,
  payload: payloadForCash,
});
