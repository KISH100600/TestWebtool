import * as Types from "../ActionTypes";

 export const QuickBookingRequest =({payload})=>({
    type : Types.QUICK_BOOKING_REQUEST,
    payload : payload
 })