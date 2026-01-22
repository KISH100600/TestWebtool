import React, { useEffect, useState } from "react";
import { Box, Tabs, Tab, Paper, Typography, Card } from "@mui/material";
import styled from "styled-components";
import ShipmentPopUp from "../../Components/ShipmentPopUp/ShipmentPopUp";
import Header from "../../Components/Layout/Header";
import { Footer } from "../../Components/Layout/Footer";
import { useDispatch, useSelector } from "react-redux";
import {
  ResetTrackingAction,
  ViewTrackingAction,
} from "../../Redux/Actions/TrackingAction";
import TrackingSearchFilter from "../../Components/SearchFilter/TrackingSearchFilter";
import { useParams } from "react-router-dom";
import { useLoadingContext } from "../../Providers/Loading/LoadingContext";
import LoadingComponent from "../../Providers/Loading/LoadingComponent";

const tabs = [
  { label: "HBL/HAWB", key: "hblNumber", type: "HBL" },
  { label: "MBL/MAWB", key: "mblNumber", type: "MBL" },
  { label: "Container Number", key: "containerNumber", type: "CNT" },
];
const Tracking = () => {
  const { saasId, hblNo } = useParams();
  const [activeTab, setActiveTab] = useState(0);
  const dispatch = useDispatch();
  const closeModal = () => {
    dispatch(ResetTrackingAction([]));
  };
  const {
    trackingDetails,
    showPopup,
    loading: trackingLoading,
  } = useSelector((state) => state.TrackingReducer);

  const { themeDetails } = useSelector((state) => state.Theme);
  const StyledCard = styled(Card)`
    .ant-card-head .ant-tabs-ink-bar {
      background-color: ${themeDetails.primaryBackgroundColor} !important;
    }
  `;
  const displayModal = (inputValue) => {
    const { key, type } = tabs[activeTab];
    const shipmentId = inputValue[key];
    dispatch(
      ViewTrackingAction({
        shipmentId,
        type,
        saasId: null, //decodeURIComponent(escape(atob(saasId))),
      })
    );
  };
  const { loading } = useLoadingContext();

  useEffect(() => {
    if (hblNo) {
      displayModal({ hblNumber: hblNo });
    }

    return () => {
      dispatch(ResetTrackingAction([]));
    };
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div style={{ height: "10vh", position: "sticky", top: 0, zIndex: 99 }}>
        <Header hideNavLinks={true} />
      </div>
      {loading && <LoadingComponent />}

      <div
        style={{
          flex: 1,
          backgroundColor: "rgb(243, 245, 247)",
          overflowY: "auto",
          paddingBottom: "2rem",
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "80vh",
          }}
        >
          <Paper
            sx={{
              borderRadius: 3,
              p: 3,
              boxShadow: "0px 6px 18px 0px #0000001A",
              position: "relative",
              width: "100%",
              maxWidth: "780px",
            }}
          >
            <Typography variant="h5" fontWeight="bold" gutterBottom>
              Track and Trace
            </Typography>
            <Typography variant="body2" gutterBottom>
              Provides real-time visibility and updates on the status and
              location of shipments across all transportation modes.
            </Typography>

            <StyledCard
              variant="outlined"
              sx={{
                pt: 3,
                p: 2,
                borderRadius: 2,
                borderColor: "#e0e0e0",
                position: "relative",
              }}
            >
              <Tabs
                value={activeTab}
                onChange={(e, newValue) => setActiveTab(newValue)}
                sx={{ mb: 2, borderBottom: "1px solid #e0e0e0" }}
              >
                {tabs.map((tab, index) => (
                  <Tab
                    key={"tracking" + index}
                    label={tab.label}
                    sx={{
                      textTransform: "none",
                      fontWeight: 500,
                      color: activeTab === index ? "#1976D2" : "#888",
                      borderBottom:
                        activeTab === index
                          ? "2px solid #1976D2"
                          : "2px solid transparent",
                    }}
                  />
                ))}
              </Tabs>
              <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
                <TrackingSearchFilter
                  activeTab={activeTab}
                  tabs={tabs}
                  onSubmit={displayModal}
                  hideRefresh={false}
                  onRefresh={() => console.log("refresh clicked")}
                />
              </Box>
            </StyledCard>
          </Paper>
        </Box>
        {!trackingLoading && showPopup && trackingDetails.length ? (
          <ShipmentPopUp
            open={!trackingLoading && showPopup && trackingDetails.length}
            selectedBookingData={trackingDetails}
            closePopUp={closeModal}
            hideDocumentsTab={true}
          />
        ) : null}
      </div>
      <div style={{ height: "auto" }}>
        <Footer />
      </div>
    </div>
  );
};

export default Tracking;
