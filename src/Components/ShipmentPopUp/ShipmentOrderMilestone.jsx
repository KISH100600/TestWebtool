import rightArrow from "../../assets/rigtharrow.png";

import co2 from "../../assets/Co2 Icons-05 1.svg";
import lcl from "../../assets/LCL.svg";
import { Card, Tooltip } from "antd";
import {
  IoIosArrowBack,
  IoIosArrowForward,
  IoIosArrowDropdown,
  IoIosArrowDropup,
} from "react-icons/io";
import CountryFlag from "../Core-Components/CountryFlag";
import TruncateText from "../TruncateText/TruncateText";
import moment from "moment";
import React, { useEffect, useRef, useState } from "react";
import Stepper from "./Stepper";
import { IconButton, Tooltip as TooltipMUI } from "@mui/material";
import { FaCircleInfo } from "react-icons/fa6";
import { useSelector } from "react-redux";
import FilterableTable from "../FilterableTable/FilterableTable";

export const DisplayArrivalTimeDifference = ({ minDate, maxDate }) => {
  const { themeDetails } = useSelector((state) => state.Theme);

  let dayDifference = "";

  if (minDate && maxDate) {
    // Convert to Date objects
    const actualDate = moment(minDate, "DD-MMM-YY");
    const estimatedDate = moment(maxDate, "DD-MMM-YY");

    // Calculate the time difference in milliseconds
    const timeDifference = estimatedDate - actualDate;

    // Convert milliseconds to days
    dayDifference = timeDifference / (1000 * 60 * 60 * 24);
  }

  const getArrivalMessage = () => {
    if (dayDifference === "") return null;
    if (dayDifference === 0) return { color: "#00c500" };
    if (dayDifference > 0) return { color: "red" };
    if (dayDifference < 0) return { color: "#00c500" };
  };
  const arrivalInfo = getArrivalMessage();
  const EtaTitle = () => {
    if (dayDifference === "") return null;
    if (dayDifference === 0)
      return (
        <div style={{ color: "#00c500", fontWeight: "bold" }}>
          Arrived On-time
        </div>
      );
    if (dayDifference > 0)
      return (
        <div style={{ color: "red", fontWeight: "bold" }}>
          Arriving Late &nbsp;
          <span style={{ color: "red", fontWeight: "700" }}>
            (+{dayDifference} days)
          </span>
        </div>
      );
    if (dayDifference < 0)
      return (
        <div style={{ color: "#00c500", fontWeight: "bold" }}>
          Arriving Early &nbsp;
          <span style={{ color: "#00c500", fontWeight: "700" }}>
            ({dayDifference} days)
          </span>
        </div>
      );
  };
  return (
    <div className="message">
      <span
        style={{
          fontWeight: "500",
        }}
      >
        {arrivalInfo ? (
          <Tooltip
            styles={{ root: { zIndex: "9999" } }}
            placement="topLeft"
            title={
              <span>
                <div style={{ fontSize: "13px" }}>{EtaTitle()}</div>
                <div style={{ fontSize: "10px" }}>
                  Estimated Arrival : {minDate}
                  <br />
                  Actual Arrival : {maxDate}
                </div>
              </span>
            }
          >
            <span role="button">
              {maxDate}&nbsp;
              {dayDifference == 0 ? (
                <span
                  style={{
                    color: "#00c500",
                  }}
                >
                  (On-time)
                </span>
              ) : dayDifference > 0 ? (
                <span
                  style={{
                    color: "red",
                  }}
                >
                  (+{dayDifference} days)
                </span>
              ) : (
                <span
                  style={{
                    color: "#00c500",
                  }}
                >
                  ({dayDifference} days)
                </span>
              )}
            </span>
          </Tooltip>
        ) : (
          <> {maxDate || minDate || "-"}</>
        )}
      </span>
    </div>
  );
};

export const DisplayDepartureTimeDifference = ({ minDate, maxDate }) => {
  const { themeDetails } = useSelector((state) => state.Theme);

  // Variable to store the result
  let dayDifference = "";

  if (minDate && maxDate) {
    // Convert to Date objects
    const actualDate = moment(minDate, "DD-MMM-YY");
    const estimatedDate = moment(maxDate, "DD-MMM-YY");

    // Calculate the time difference in milliseconds
    const timeDifference = estimatedDate - actualDate;

    // Convert milliseconds to days
    dayDifference = timeDifference / (1000 * 60 * 60 * 24);
  }

  const getArrivalMessage = () => {
    if (dayDifference === "") return null;
    if (dayDifference === 0) return { color: "#00c500" };
    if (dayDifference > 0) return { color: "red" };
    if (dayDifference < 0) return { color: "#00c500" };
  };
  const arrivalInfo = getArrivalMessage();
  const EtaTitle = () => {
    if (dayDifference === "") return null;
    if (dayDifference === 0)
      return (
        <div style={{ color: "#00c500", fontWeight: "bold" }}>
          Departed On-time
        </div>
      );
    if (dayDifference > 0)
      return (
        <div style={{ color: "red", fontWeight: "bold" }}>
          Departed Late &nbsp;
          <span style={{ color: "red", fontWeight: "700" }}>
            (+{dayDifference} days)
          </span>
        </div>
      );
    if (dayDifference < 0)
      return (
        <div style={{ color: "#00c500", fontWeight: "bold" }}>
          Departed Early &nbsp;
          <span style={{ color: "#00c500", fontWeight: "700" }}>
            ({dayDifference} days)
          </span>
        </div>
      );
  };
  return (
    <div className="message">
      <span
        style={{
          fontWeight: "500",
        }}
      >
        {arrivalInfo ? (
          <Tooltip
            styles={{ root: { zIndex: "9999" } }}
            placement="topLeft"
            title={
              <span>
                <div style={{ fontSize: "13px" }}>{EtaTitle()}</div>
                <div style={{ fontSize: "10px" }}>
                  Estimated Departure : {minDate}
                  <br />
                  Actual Departure : {maxDate}
                </div>
              </span>
            }
          >
            <span role="button">
              {maxDate}&nbsp;
              {dayDifference == 0 ? (
                <span
                  style={{
                    color: "#00c500",
                  }}
                >
                  (On-time)
                </span>
              ) : dayDifference > 0 ? (
                <span
                  style={{
                    color: "red",
                  }}
                >
                  (+{dayDifference} days)
                </span>
              ) : (
                <span
                  style={{
                    color: "#00c500",
                  }}
                >
                  ({dayDifference} days)
                </span>
              )}
            </span>
          </Tooltip>
        ) : (
          <> {maxDate || minDate || "-"}</>
        )}
      </span>
    </div>
  );
};

const ShipmentOrderMilestone = ({ shipmentSummary }) => {
  const { themeDetails } = useSelector((state) => state.Theme);

  //  for_ongoing-status_of_focus_milestones

  //
  const [showBodyCard, setShowBodyCard] = useState(true);

  //  const scrollLeftValue = getDoc.scrollLeft

  return (
    <div>
      <Card
        style={{
          width: "100%",
          border: "none",
        }}
        className="mx-auto p-0 mob_response ship_section"
        id="mobile_margin"
      >
        <div>
          <div>
            <div className="booking_row px-4">
              <div className="booking_content">
                <p className="m-0 mb-1">Order No</p>
                <p className="m-0">
                  {moment(
                    shipmentSummary.bookedDate,
                    "YYYY-MM-DDThh:mm:ss"
                  ).format("DD-MMM-YYYY")}
                </p>
              </div>
              <div className="booking_content">
                <p className="m-0 mb-1">Order Date</p>
                <p className="m-0">
                  {/* {shipmentSummary["etd_atd"]} */}
                  <DisplayDepartureTimeDifference
                    minDate={shipmentSummary["estimatedDeparture"]}
                    maxDate={shipmentSummary["actualDeparture"]}
                  />
                  {/* <DisplayDepartureTimeDifference
                        minDate={rowDatas["estimatedDeparture"]}
                        maxDate={rowDatas["actualDeparture"]}
                      /> */}
                </p>
                {/* <p className="m-0">{EstimatedDepartureTemplate(rowDatas)}</p> */}
              </div>
              <div className="booking_content">
                <p className="m-0 mb-1">Invoice No</p>
                <p className="m-0">
                  -
                  {/* <DisplayArrivalTimeDifference
                    minDate={shipmentSummary["estimatedArrival"]}
                    maxDate={shipmentSummary["actualArrival"]}
                  /> */}
                  {/* <DisplayArrivalTimeDifference
                        minDate={rowDatas["estimatedArrival"]}
                        maxDate={rowDatas["actualArrival"]}
                      /> */}
                </p>
                {/* <p className="m-0">{EstimatedArrivalTemplate(rowDatas)}</p> */}
              </div>
              <div className="booking_content">
                <p className="m-0 mb-1">Invoice Date</p>
                <p className="m-0">
                  {/* <img className="me-1" src={lcl} /> */}
                  {shipmentSummary.mode}
                </p>
              </div>
              <div className="booking_content">
                <p className="m-0 mb-1">Invoice Date</p>
                <p className="m-0">
                  {/* <img className="me-1" src={lcl} /> */}
                  {shipmentSummary.mode}
                </p>
              </div>
            </div>
            <br />
            <div className="booking_row px-4">
              <div className="booking_content">
                <p className="m-0 mb-1">Order No</p>
                <p className="m-0">
                  {moment(
                    shipmentSummary.bookedDate,
                    "YYYY-MM-DDThh:mm:ss"
                  ).format("DD-MMM-YYYY")}
                </p>
              </div>
              <div className="booking_content">
                <p className="m-0 mb-1">Order Date</p>
                <p className="m-0">
                  {/* {shipmentSummary["etd_atd"]} */}
                  <DisplayDepartureTimeDifference
                    minDate={shipmentSummary["estimatedDeparture"]}
                    maxDate={shipmentSummary["actualDeparture"]}
                  />
                  {/* <DisplayDepartureTimeDifference
                        minDate={rowDatas["estimatedDeparture"]}
                        maxDate={rowDatas["actualDeparture"]}
                      /> */}
                </p>
                {/* <p className="m-0">{EstimatedDepartureTemplate(rowDatas)}</p> */}
              </div>
              <div className="booking_content">
                <p className="m-0 mb-1">Invoice No</p>
                <p className="m-0">
                  -
                  {/* <DisplayArrivalTimeDifference
                    minDate={shipmentSummary["estimatedArrival"]}
                    maxDate={shipmentSummary["actualArrival"]}
                  /> */}
                  {/* <DisplayArrivalTimeDifference
                        minDate={rowDatas["estimatedArrival"]}
                        maxDate={rowDatas["actualArrival"]}
                      /> */}
                </p>
                {/* <p className="m-0">{EstimatedArrivalTemplate(rowDatas)}</p> */}
              </div>
              <div className="booking_content">
                <p className="m-0 mb-1">Invoice Date</p>
                <p className="m-0">
                  {/* <img className="me-1" src={lcl} /> */}
                  {shipmentSummary.mode}
                </p>
              </div>
              <div className="booking_content">
                <p className="m-0 mb-1">Invoice Date</p>
                <p className="m-0">
                  {/* <img className="me-1" src={lcl} /> */}
                  {shipmentSummary.mode}
                </p>
              </div>
            </div>
            <br />
            <div style={{ border: "1px solid #f5ececff", padding: "1vw" }}>
              <FilterableTable
                tableBodyData={[
                  {
                    sno: 1,
                    item: "SKU1",
                    desc: "SKU1 Desc",
                    ordered: 1,
                    balance: 2,
                  },
                  {
                    sno: 2,
                    item: "SKU2",
                    desc: "SKU2 Desc",
                    ordered: 1,
                    balance: 2,
                  },
                  {
                    sno: 3,
                    item: "SKU3",
                    desc: "SKU3 Desc",
                    ordered: 1,
                    balance: 2,
                  },
                  {
                    sno: 4,
                    item: "SKU4",
                    desc: "SKU4 Desc",
                    ordered: 1,
                    balance: 2,
                  },
                ]}
                tableTitle={"SKU Item List"}
                displayHeaders={[
                  { label: "S.No", key: "sno", status: true },
                  { label: "SKU Item", key: "item", status: true },
                  { label: "SKU Description", key: "desc", status: true },
                  { label: "Ordered Pieces", key: "ordered", status: true },
                  { label: "Balance Pieces", key: "balance", status: true },
                ]}
                hideSearchBar
              />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default React.memo(ShipmentOrderMilestone);
