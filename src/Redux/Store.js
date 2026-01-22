import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import rootReducer from "./Reducers/index";
import rootSaga from "./Sagas/index";

function saveToLocalStorage(state) {
  try {
    const selectedState = {
      Login: { ...state.Login, dsrAuth: false }, // Replace with actual reducer key you want to persist
      WMS: {
        gdnHeaderData: state.WMS.gdnHeaderData,
        grnHeaderData: state.WMS.grnHeaderData,
        stockHeaderData: state.WMS.stockHeaderData,
        stockMovementHeaderData: state.WMS.stockMovementHeaderData,
        stockLedgerHeaderData: state.WMS.stockLedgerHeaderData,
        stockAgingHeaderData: state.WMS.stockAgingHeaderData,
      },
      Booking: {
        bookingHeaders: state.Booking.bookingHeaders,
      },
      AgentContainerList: {
        bookingHeaders: state.AgentContainerList.bookingHeaders,
      },
      POMS: {
        poHeaderData: state.POMS.poHeaderData,
        supplierHeaderData: state.POMS.supplierHeaderData,
        countryHeaderData: state.POMS.countryHeaderData,
        productsHeaderData: state.POMS.productsHeaderData,
      },
    };
    const serializedState = JSON.stringify(selectedState);
    localStorage.setItem("store", serializedState);
  } catch (e) {
    console.error("Failed to save state:", e);
  }
}

function loadFromLocalStorage() {
  try {
    const serializedStore = localStorage.getItem("store");
    if (serializedStore === null) return undefined;

    const parsed = JSON.parse(serializedStore);

    // Ensure we only return valid keys (prevent future errors)
    return {
      Login: parsed.Login,
      WMS: parsed.WMS,
      Booking: parsed.Booking,
      AgentContainerList: parsed.AgentContainerList,
      POMS: parsed.POMS,
    };
  } catch (e) {
    console.error("Failed to load state:", e);
    return undefined;
  }
}

const persistedState = loadFromLocalStorage();
const sagaMiddleware = createSagaMiddleware();
const middleware = [sagaMiddleware];

const store = configureStore({
  reducer: rootReducer,
  preloadedState: persistedState,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(middleware),
});
sagaMiddleware.run(rootSaga);

export default store;
store.subscribe(() => saveToLocalStorage(store.getState()));
