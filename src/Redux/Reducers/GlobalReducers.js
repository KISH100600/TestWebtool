import {
  GLOBAL_SHOW_MAP,
  GLOBAL_SHOW_TEXT,
  GLOBAL_CHANGE_DEST,
  GLOBAL_CHANGE_ORIGIN,
  GLOBAL_SHOW_QUOTE,
} from "../ActionTypes";
const initialState = {
  showMap: false,
  showText: false,
  destinationPort: {},
  originPort: {},
  showQuote: false,
};
function globalReducer(state = initialState, action) {
  switch (action.type) {
    case GLOBAL_SHOW_MAP:
      return {
        ...state,
        showmap: true,
        showText: false,
      };
    case GLOBAL_SHOW_TEXT:
      return {
        ...state,
        showmap: false,
        showText: action.payload,
      };
    case GLOBAL_CHANGE_DEST:
      return {
        ...state,
        destinationPort: action.payload,
      };
    case GLOBAL_CHANGE_ORIGIN:
      return {
        ...state,
        originPort: action.payload,
      };
    case GLOBAL_SHOW_QUOTE:
      return {
        ...state,
        showQuote: action.payload,
      };

    default:
      return state;
  }
}
export default globalReducer;
