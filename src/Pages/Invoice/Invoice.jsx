// import { Typography } from "@mui/material";
import "./invoice.css";
import React, { useEffect, useState } from "react";
import Navbar from "../../Components/Layout/Navbar";
import InvoiceDetails from "./Credit/InvoiceDetails";
import CashTable from "./Cash/CashTable";
import "./Credit/invoiceTbl.css";
import { useDispatch, useSelector } from "react-redux";
import { Box } from "@mui/material";
import shipgif from "../../assets/shipnxtgif.gif";
import { InvoiceReportAction } from "../../Redux/Actions/InvoiceReportAction";
import Cookies from "js-cookie";
import { InvoiceCashAction } from "../../Redux/Actions/InvoiceCashAction";

const Invoice = () => {
  //for normal customer logic starting
  const datas = useSelector(
    (state) => state.invoiceReport?.InvoiceReport?.result
  );
  // const storedToken = JSON.parse(Cookies.get("profileToken"));
  const reportLoading = useSelector((state) => state.invoiceReport?.loading);
  const cashLoading = useSelector((state) => state.InvoiceC.loading);
  const user = "CreditCustomer";
  const [filterValue, setFilterValue] = useState(30);
  const [selectedDropdownItem, setSelectedDropdownItem] =
    useState("Past 30 Days");
  const dispatch = useDispatch();
  const todayDate = new Date().toISOString().split("T")[0];
  // const payload = {
  //   subledgerType: "Customer",
  //   subledgerId: storedToken?.nxtCustomerId,
  //   companyId: "237",
  //   toDate: todayDate,
  //   filter_days: filterValue ? filterValue : "",
  //   baseCurrency: "Yes",
  // };

  // useEffect(() => {
  //   if (storedToken && user !== "CashCustomer") {
  //     dispatch(InvoiceReportAction({ payload }));
  //   }
  // }, [filterValue]);

  //for normal customer logic ending

  //for cash customer logic starting

  const [filterValueCash, setFilterValueCash] = useState(30);
  const [selectedDropdownItemForCash, setSelectedDropdownItemForCash] =
    useState("Past 30 Days");
  const payloadForCash = {
    // subledgerId: storedToken?.usertoken,
    companyId: "237",
    filter_days: filterValueCash ? filterValueCash : "",
  };
  // useEffect(() => {
  //   if (storedToken && user === "CashCustomer") {
  //     dispatch(InvoiceCashAction({ payloadForCash }));
  //   }
  // }, [filterValueCash]);

  if (reportLoading && user !== "CashCustomer") {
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

  if (cashLoading && user === "CashCustomer") {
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

  //for cash customer logic starting

  return (
    <>
      <div
        style={{
          // width: "100%",
          background: "#F8FAFC",
          paddingTop: "20px",
          paddingBottom: "50px",
          minWidth: "1254px",
        }}
      >
        <div className="invoiceC  mx-auto container-fluid">
          <div className="text-show">
            <div>
              {/* <Typography
                style={{ fontSize: "28px", fontWeight: "700" }}
                className="shipments-head"
              >
                Invoice
              </Typography> */}
              <p
                style={{ fontSize: "28px", fontWeight: "700" }}
                className="m-0 shipments-head"
              >
                Invoice
              </p>
              <div>
                <Navbar />
              </div>
            </div>
          </div>
          <div
            className="shadow mx-auto mt-3"
            style={{ maxWidth: "1255px", position: "relative", zIndex: 1 }}
          >
            {user !== "CashCustomer" ? (
              <InvoiceDetails
                datas={datas}
                setFilterValue={setFilterValue}
                selectedDropdownItem={selectedDropdownItem}
                setSelectedDropdownItem={setSelectedDropdownItem}
              />
            ) : (
              <CashTable
                setFilterValueCash={setFilterValueCash}
                selectedDropdownItemForCash={selectedDropdownItemForCash}
                setSelectedDropdownItemForCash={setSelectedDropdownItemForCash}
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Invoice;
