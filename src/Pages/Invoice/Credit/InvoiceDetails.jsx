import { useState } from "react";
import "../invoice.css";
import moneyImage from "../../../assets/money.png";
import { Typography } from "@mui/material";
import DownloadIcon from "../../../assets/Download.png";
import ViewCreditMdl from "./ViewCreditMdl";
import CreditTabs from "./CreditTabs";
import { useSelector } from "react-redux";

const InvoiceDetails = ({
  datas,
  setFilterValue,
  setSelectedDropdownItem,
  selectedDropdownItem,
}) => {
  const [showCredit, setShowCredit] = useState(false);
  const { themeDetails } = useSelector((state) => state.Theme);

  return (
    <div>
      <div style={{ maxWidth: "1255px", background: "white" }} className="pb-4">
        <div className="row w-50 px-4 d-flex mt-1">
          <div className="col-6 d-flex">
            <div className="my-auto p-1" style={{ backgroundColor: "#F8FAFC" }}>
              <img src={moneyImage} width="34px" height="34px" />
            </div>

            <div className="p-3">
              <div
                className=""
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "24px",
                  color: "#495A6E",
                }}
              >
                Total Due Amount
              </div>
              <div style={{ fontSize: "24px", fontWeight: 700 }}>
                {datas?.totalDueAmount}
                <span style={{ fontSize: "18px", fontWeight: 500 }}>
                  {datas?.currencycode}
                </span>
              </div>
              <div
                className=""
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "24px",
                  color: "rgba(73, 90, 110, 1)",
                }}
              >
                Unpaid Invoices : {datas?.status?.unpaidInvoices}
              </div>
            </div>
          </div>
          <div className="col-6 d-flex ">
            <div
              className=" my-auto p-1"
              style={{ backgroundColor: "#F8FAFC" }}
            >
              <img src={moneyImage} width="34px" height="34px" />
            </div>
            <div className="p-3">
              <div
                className=""
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "24px",
                  color: "rgba(73, 90, 110, 1)",
                }}
              >
                Overdue Amount
              </div>
              <div style={{ fontSize: "24px", fontWeight: 700 }}>
                {datas?.overdueAmount}
                <span style={{ fontSize: "18px", fontWeight: 500 }}>
                  {datas?.currencycode}
                </span>
              </div>
              <div
                className=""
                style={{
                  fontSize: "14px",
                  fontWeight: 400,
                  lineHeight: "24px",
                  color: "rgba(73, 90, 110, 1)",
                }}
              >
                Overdue Invoices :{datas?.status?.overdueInvoices}
              </div>
            </div>
          </div>
        </div>
        <div
          className="w-100 d-flex mt-2 justify-content-between"
          style={{ padding: "16px 34px" }}
        >
          <div className="" style={{ paddingLeft: "10px" }}>
            <Typography
              style={{
                fontSize: "20px",
                fontWeight: 500,
                lineHeight: "34px",
              }}
            >
              Ageing + Outstanding details
            </Typography>
            <Typography
              className="outstanding-text"
              style={{
                fontWeight: 400,
                fontSize: "14px",
                lineHeight: "24px",
              }}
            >
              Total Outstanding Amount
            </Typography>
          </div>

          <div
            className="d-flex justify-content-end "
            style={{ paddingRight: "10px", alignSelf: "center" }}
          >
            {/* <div className="my-auto" style={{ paddingRight: "30px" }}>
              <Link
                onClick={() => setShowCredit(true)}
                className=" invoice-link"
                style={{
                  textDecoration: "underline",
                  color: "#000088",
                  fontSize: "14px",
                  fontWeight: 700,
                }}
                to="/invoice"
              >
                View My Credit
              </Link>
            </div> */}
            <ViewCreditMdl
              open={showCredit}
              close={() => setShowCredit(false)}
            />
            <div className="">
              <button
                className="d-flex align-items-center justify-content-center rounded "
                style={{
                  minWidth: "150px",
                  height: "40px",
                  backgroundColor: themeDetails.primaryBackgroundColor,
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                }}
              >
                <span
                  className="d-flex me-3"
                  style={{ width: "16px", height: "16px" }}
                >
                  <img src={DownloadIcon} />
                </span>
                <Typography sx={{ fontSize: "14px", fontWeight: 500 }}>
                  Download
                </Typography>
              </button>
            </div>
          </div>
        </div>
        <div className=" w-100 " style={{ padding: "16px 34px" }}>
          <table className="w-100" style={{ textAlign: "start" }}>
            <thead>
              <tr>
                <th
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <Typography
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      lineHeight: "24px",
                      color: "rgba(73, 90, 110, 1)",
                    }}
                  >
                    0 - 30 Days
                  </Typography>
                </th>
                <th
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <Typography
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      lineHeight: "24px",
                      color: "rgba(73, 90, 110, 1)",
                    }}
                  >
                    31 - 60 Days
                  </Typography>
                </th>
                <th
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <Typography
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      lineHeight: "24px",
                      color: "rgba(73, 90, 110, 1)",
                    }}
                  >
                    61 - 90 Days
                  </Typography>
                </th>
                <th
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <Typography
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      lineHeight: "24px",
                      color: "rgba(73, 90, 110, 1)",
                    }}
                  >
                    91 - 120 Days
                  </Typography>
                </th>
                <th
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <Typography
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      lineHeight: "24px",
                      color: "rgba(73, 90, 110, 1)",
                    }}
                  >
                    Over 120 Days
                  </Typography>
                </th>
                <th
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <Typography
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      lineHeight: "24px",
                      color: "rgba(73, 90, 110, 1)",
                    }}
                  >
                    Unadjusted
                  </Typography>
                </th>
                <th
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <Typography
                    style={{
                      fontSize: "14px",
                      fontWeight: "700",
                      lineHeight: "24px",
                      color: "rgba(73, 90, 110, 1)",
                    }}
                  >
                    Net Outstanding Amount
                  </Typography>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <div className="bold" style={{ fontSize: "20px" }}>
                    {datas?.dueDaysRanges?.["0-30"]}
                    <span>{datas?.currencycode}</span>
                  </div>
                </td>
                <td
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <div className="bold" style={{ fontSize: "20px" }}>
                    {datas?.dueDaysRanges?.["31-60"]}
                    <span>{datas?.currencycode}</span>
                  </div>
                </td>
                <td
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <div className="bold" style={{ fontSize: "20px" }}>
                    {datas?.dueDaysRanges?.["61-90"]}
                    <span>{datas?.currencycode}</span>
                  </div>
                </td>
                <td
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <div className="bold" style={{ fontSize: "20px" }}>
                    {datas?.dueDaysRanges?.["91-120"]}
                    <span>{datas?.currencycode}</span>
                  </div>
                </td>
                <td
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <div className="bold" style={{ fontSize: "20px" }}>
                    {datas?.dueDaysRanges?.["Over 120 Days"]}
                    <span>{datas?.currencycode}</span>
                  </div>
                </td>
                <td
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <div className="bold" style={{ fontSize: "20px" }}>
                    {datas?.Unadjusted}
                  </div>
                </td>
                <td
                  style={{
                    borderRight: "1px solid rgba(231, 234, 240, 1)",
                    paddingLeft: "16px",
                  }}
                >
                  <div className="bold" style={{ fontSize: "20px" }}>
                    {datas?.outstanding1}
                    {datas?.currencycode}
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div style={{ marginTop: "50px" }}>
            {/* <CreditTable filterValue={filterValue} setFilterValue={setFilterValue} /> */}
            <CreditTabs
              setFilterValue={setFilterValue}
              selectedDropdownItem={selectedDropdownItem}
              setSelectedDropdownItem={setSelectedDropdownItem}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvoiceDetails;
