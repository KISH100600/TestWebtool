import { THEME_REQUEST, THEME_RESPONSE } from "../ActionTypes";

const initialState = {
  error: null,
  loading: false,
  themeDetails: {
    primaryBackgroundColor: "#011C69",
    secondaryBackgroundColor: "#384656",
    primaryFontColor: "#384656",
    secondaryFontColor: "#383636",
    buttonColor: "#1E88E5",
  },
};
function ThemeReducer(state = initialState, action) {
  switch (action.type) {
    // case THEME_REQUEST:
    //   return { ...state.themeDetails };
    case THEME_RESPONSE:
      return {
        ...state,
        themeDetails: action.payload
          ? action.payload
          : initialState.themeDetails,
      };
    default:
      return {
        ...state,
      };
  }
}

export default ThemeReducer;
