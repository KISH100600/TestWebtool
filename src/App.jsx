import { useEffect, useMemo } from "react";
import "./App.css";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "react-toastify/dist/ReactToastify.css";
import AppRoutes from "./Routes";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { createSelector } from "@reduxjs/toolkit";

import { LoadingProvider } from "./Providers/Loading/LoadingContext";
import { getTheme } from "./Redux/Actions/ThemeAction";

const router = createBrowserRouter(AppRoutes, {
  future: {
    v7_startTransition: true,
  },
});

function AppRouterConfig() {
  return <RouterProvider router={router} />;
}

function App() {
  const selectAllLoading = createSelector(
    [
      (state) => state.Login.loginLoading,
      (state) => state.Booking.loading,
      (state) => state.ViewBooking.loading,
      (state) => state.WMS.loading,
      (state) => state.TrackingReducer.loading,
      (state) => state.DsrReport.loading,
      (state) => state.QuotationList.loading,
      (state) => state.UpdatePassword.loading,
      (state) => state.POMS.loading,
      (state) => state.Theme,
    ],
    (
      loginLoading,
      shipmentLoading,
      viewBookingsLoading,
      wmsLoading,
      trackingLoading,
      dsrLoading,
      quotationLoading,
      updatePasswordLoading,
      pomsLoading,
      theme
    ) => ({
      loginLoading,
      shipmentLoading,
      viewBookingsLoading,
      wmsLoading,
      trackingLoading,
      dsrLoading,
      quotationLoading,
      updatePasswordLoading,
      pomsLoading,
      theme,
    })
  );

  const {
    loginLoading,
    shipmentLoading,
    viewBookingsLoading,
    wmsLoading,
    trackingLoading,
    dsrLoading,
    quotationLoading,
    updatePasswordLoading,
    pomsLoading,
    theme,
  } = useSelector(selectAllLoading);

  const { themeDetails } = theme;

  // Combine and memoize loading status
  const isAnyLoading = useMemo(
    () =>
      loginLoading ||
      shipmentLoading ||
      viewBookingsLoading ||
      wmsLoading ||
      trackingLoading ||
      dsrLoading ||
      quotationLoading ||
      updatePasswordLoading ||
      pomsLoading,
    [
      loginLoading,
      shipmentLoading,
      viewBookingsLoading,
      wmsLoading,
      trackingLoading,
      dsrLoading,
      quotationLoading,
      updatePasswordLoading,
      pomsLoading,
    ]
  );

  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(getTheme());
  }, []);

  return (
    <div
      style={{
        "--scrollbar-thumb-color": themeDetails?.secondaryBackgroundColor,
        "--primary-font-color": themeDetails?.primaryFontColor,
        "--secondary-color": themeDetails?.secondaryFontColor,
      }}
    >
      <LoadingProvider loading={isAnyLoading}>
        <AppRouterConfig />
      </LoadingProvider>
    </div>
  );
}

export default App;
