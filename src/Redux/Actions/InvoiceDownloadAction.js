import * as Types from "../ActionTypes";
export const InvoiceDownloadRequest = ({payload}) => ({
  type: Types.INVOICE_DOWNLOAD_REQUEST,
  payload: payload,
});
