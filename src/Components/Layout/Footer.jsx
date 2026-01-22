import { Typography } from "@mui/material";
import { useSelector } from "react-redux";
import React from "react";

export const Footer = () => {
  const { themeDetails } = useSelector((state) => state.Theme);
  return (
    <div
      className="container_fluid d-flex justify-content-between text-white"
      style={{
        minWidth: "100%",
        width: "100%",
        height: "2vh",
        alignItems: "center",
        padding: "2.5vh",
        position: "sticky",
        bottom: "0px",
        zIndex: "999",
        background: themeDetails.secondaryBackgroundColor,
      
      }}
    >
      <div
        className="footer_content d-flex justify-content-start gap-5"
        style={{ width: "453px", color: "#FFFFFF" }}
      >
        <Typography
          sx={{ fontSize: "15px", fontWeight: "400", lineHeight: "23.44px" }}
        >
          Terms and Service
        </Typography>
        <Typography
          sx={{ fontSize: "15px", fontWeight: "400", lineHeight: "23.44px" }}
        >
          Privacy Policy
        </Typography>
      </div>
      <div>
        <Typography
          sx={{ fontSize: "15px", fontWeight: "400", lineHeight: "23.44px" }}
        >
          All Rights Reserved @ NewageNXT 2024
        </Typography>
      </div>
    </div>
  );
};
