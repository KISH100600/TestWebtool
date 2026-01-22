import * as Types from "../ActionTypes";
export const InvoiceReportAction = ({payload}) => ({
  type: Types.INVOICE_REPORT_REQUEST,
  payload: payload,
});
