import React, { useEffect } from "react";
import Navbar from "../../Components/Layout/Navbar";
import { Box, Typography } from "@mui/material";
import Qbooking from "./Qbooking";
import "./quickBooking.css";
import shipgif from "../../assets/shipnxtgif.gif";
import { useDispatch, useSelector } from "react-redux";
import { QuickBookingRequest } from "../../Redux/Actions/QuickBookingAction";
import { useLocation } from "react-router-dom";
import Cookies from "js-cookie";

const Quick = () => {
  const dispatch = useDispatch();
  const loading = useSelector((state) => state.QuickBooking?.loading);
  const storedToken = JSON.parse(Cookies.get("profileToken"));
  const { state } = useLocation();
  const payload = {
    originName: state?.rowData ? state?.rowData?.origin : "",
    booking_id: storedToken?.nxtCustomerId,
    destinationName: state?.rowData ? state?.rowData?.destination : "",
    serviceType: state?.rowData ? state?.rowData?.load : "",
  };
  useEffect(() => {
    dispatch(QuickBookingRequest({ payload }));
  }, []);

  if (loading) {
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh",
          // alignSelf:"center"
        }}
      >
        {/* <CircularProgress style={{ color: "#0DA3DE " }} /> */}
        <img src={shipgif} width="140px" height="140px" />
      </Box>
    );
  }

  return (
    // <div
    //   style={{
    //     width: "100%",
    //     background:
    //       "linear-gradient(to bottom, white 20%,  rgb(248, 250, 252) 15%)",
    //   }}
    // >

    <div
      style={{
        //  maxWidth: "1255px",
        background: "#F8FAFC",
        paddingTop: "20px",
        paddingBottom: "50px",
        height: "calc(100vh - 120px)",
      }}
      className="shipmentIndex  px-auto container-fluid"
    >
      <div className="text-show">
        <div>
          <Typography
            style={{ fontSize: "28px", fontWeight: "700", color: "black" }}
            className="shipments-head text-dark"
          >
            Quick Booking
          </Typography>
          <div>
            <Navbar />
          </div>
        </div>
      </div>
      <div
        style={{ marginTop: "30px", maxWidth: "1255px" }}
        className="mx-auto "
      >
        <Qbooking />
      </div>
    </div>
  );
};

export default Quick;
