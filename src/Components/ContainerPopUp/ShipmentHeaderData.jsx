import rightArrow from "../../assets/rigtharrow.png";

import co2 from "../../assets/Co2 Icons-05 1.svg";
import lcl from "../../assets/LCL.svg";
import { Card } from "antd";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import CountryFlag from "../Core-Components/CountryFlag";
import TruncateText from "../TruncateText/TruncateText";
import moment from "moment";
// import {
//   DisplayArrivalTimeDifference,
//   DisplayDepartureTimeDifference,
// } from "../FilterableTable/DisplayTimeDifference";
import React, { useEffect, useRef, useState } from "react";
import Stepper from "./Stepper";
import { IoIosArrowDropdown } from "react-icons/io";
import { IconButton, Tooltip } from "@mui/material";
import { IoIosArrowDropup } from "react-icons/io";
import { useSelector } from "react-redux";

// import { useLocation } from "react-router-dom";
export const DisplayArrivalTimeDifference = ({ rowData, minDate, maxDate }) => {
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
          color: arrivalInfo ? arrivalInfo.color : "",
          fontWeight: "500",
        }}
      >
        {arrivalInfo ? (
          <Tooltip
            overlayStyle={{ zIndex: "9999" }}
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

export const DisplayDepartureTimeDifference = ({
  rowData,
  minDate,
  maxDate,
}) => {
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
            overlayStyle={{ zIndex: "9999" }}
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

const ShipmentHeaderData = ({ shipmentData }) => {
  const {
    milestones,
    documents,
    milestone_destination,
    milestone_origin,
    milestone_transit,
  } = shipmentData;
  const getlastStatus = document.getElementsByClassName("Inprogress");
  const getlastCompleteStatus = document.getElementsByClassName("Complete");
  const { themeDetails } = useSelector((state) => state.Theme);

  //  for_ongoing-status_of_focus_milestones

  const stepbox = useRef(null);

  useEffect(() => {
    if (milestones.length > 7) {
      if (getlastStatus) {
        stepbox.current.scrollLeft = getlastStatus[0]?.offsetLeft;
      } else if (getlastCompleteStatus) {
        stepbox.current.scrollLeft = getlastCompleteStatus[0]?.offsetLeft;
      }
    }
  }, []);

  //drag and drop

  const [showLeftArrow, setShowLeftArrow] = useState(true);
  const [showRightArrow, setShowRightArrow] = useState(true);
  const [showBodyCard, setShowBodyCard] = useState(true);

  //  const scrollLeftValue = getDoc.scrollLeft

  const manageIcons = () => {
    let ScrollValue = Math.round(stepbox.current.scrollLeft);
    let maxscrollwidth =
      stepbox.current.scrollWidth - stepbox.current.clientWidth;
    if (ScrollValue > 0) {
      setShowLeftArrow(true);
    } else {
      setShowLeftArrow(false);
    }

    if (maxscrollwidth > ScrollValue) {
      setShowRightArrow(true);
    } else {
      setShowRightArrow(false);
    }
  };

  const [isDragging, setIsDragging] = useState(false);

  const dragging = (e) => {
    stepbox.current.scrollLeft -= e.movementX;
    manageIcons();
  };
  const dragStop = () => {
    setIsDragging(false);
  };

  const handleScrollLeft = () => {
    stepbox.current.scrollLeft -= 125;
    manageIcons();
  };
  const handleScrollRight = () => {
    stepbox.current.scrollLeft += 125;
    manageIcons();
  };

  return (
    <div>
      <>
        <Card
          style={{
            width: "100%",
            border: "none",
          }}
          className="mx-auto p-0 mob_response ship_section"
          id="mobile_margin"
        >
          <div>
            <div className="reference_row d-flex flex-row px-4">
              <div className="col-3">
                <h6 className="me-2 m-0">Shipment ID :</h6>

                <h6 className="m-0">
                  <TruncateText text={shipmentData.booking_id} length={20} />
                </h6>
              </div>

              <div className="col-3">
                <h6 className="m-0 me-2">HBL :</h6>
                <h6 className="m-0">
                  <TruncateText text={shipmentData.hbl_number} length={20} />
                </h6>
              </div>
              <div className="col-6 row">
                <div className="col-11 row justify-content-left">
                  <h6 className="col-3">Order No :</h6>
                  <h6 className="col-9">
                    <TruncateText text={shipmentData.order_no} length={15} />
                  </h6>
                </div>
                <div className="col-1">
                  <Tooltip
                    placement={"bottom"}
                    title={
                      showBodyCard
                        ? "Hide Shipment Details"
                        : "Show Shipment Details"
                    }
                  >
                    <IconButton
                      variant={"text"}
                      onClick={() => setShowBodyCard(!showBodyCard)}
                    >
                      {!showBodyCard ? (
                        <IoIosArrowDropdown
                          style={{
                            cursor: "pointer",
                            color: themeDetails.primaryBackgroundColor,
                          }}
                          size={25}
                        />
                      ) : (
                        <IoIosArrowDropup
                          style={{
                            cursor: "pointer",
                            color: themeDetails.primaryBackgroundColor,
                          }}
                          size={25}
                        />
                      )}
                    </IconButton>
                  </Tooltip>
                </div>
              </div>
            </div>
            <div className={!showBodyCard ? "bookingRow" : ""}>
              <div
                className="row destination_row mb-3"
                style={
                  {
                    // boxShadow: !showBodyCard
                    //   ? " rgba(60, 64, 67, 0.3) 0px 1px 2px 0px, rgba(60, 64, 67, 0.15) 0px 1px 3px 1px"
                    //   : "none",
                  }
                }
              >
                <div className="col-10 left_column m-0">
                  <div className="from_box">
                    {/* <img src={uaeFlag} alt="" className="flag_img me-2" /> */}
                    <CountryFlag
                      countryCode={shipmentData.origin_countrycode}
                      size={30}
                    />
                    &nbsp;&nbsp;
                    <h6 className="m-0">
                      {shipmentData.origin}&nbsp;(
                      {shipmentData.origin_countrycode})
                    </h6>
                    <img src={rightArrow} alt="" className="mx-3" />
                  </div>
                  <div className="to_box">
                    {/* <img src={indFlag} alt="" className="flag_img me-2" /> */}
                    <CountryFlag
                      countryCode={shipmentData.destination_countrycode}
                      size={30}
                    />
                    &nbsp;&nbsp;
                    <h6 className="m-0">
                      {shipmentData.destination}&nbsp;(
                      {shipmentData.destination_countrycode})
                    </h6>
                    {/* <img src={OrImg} alt="" className='mx-3' /> */}
                  </div>
                  {/* <div className="estimate_box">
                        <img src={ship} alt="" className='me-2' />
                        <p className='m-0'>Est. T/T</p>
                        <p className='mx-2 m-0'>9 Days (5 Days Port to Port)</p>
                    </div> */}
                </div>
                <div
                  className="col-2 right_column m-0"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-around",
                  }}
                >
                  <div className="bookedButton">
                    <span>{shipmentData.status}</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="booking_row">
                  <div className="booking_content">
                    <p className="m-0 mb-1">Booking Date</p>
                    <p className="m-0">
                      {/* {moment(shipmentData.booked_on, "YYYY-MM-DDThh:mm:ss").format(
                        "DD-MMM-YYYY"
                      )} */}
                      {shipmentData.booked_on}
                    </p>
                  </div>
                  <div className="booking_content">
                    <p className="m-0 mb-1">ETD / ATD</p>
                    <p className="m-0">
                      {shipmentData["etd_atd"]}
                      {/* <DisplayDepartureTimeDifference
                        minDate={rowDatas["estimatedDeparture"]}
                        maxDate={rowDatas["actualDeparture"]}
                      /> */}
                    </p>
                    {/* <p className="m-0">{EstimatedDepartureTemplate(rowDatas)}</p> */}
                  </div>
                  <div className="booking_content">
                    <p className="m-0 mb-1">ETA / ATA</p>
                    <p className="m-0">
                      {shipmentData["eta_ata"]}
                      {/* <DisplayArrivalTimeDifference
                        minDate={rowDatas["estimatedArrival"]}
                        maxDate={rowDatas["actualArrival"]}
                      /> */}
                    </p>
                    {/* <p className="m-0">{EstimatedArrivalTemplate(rowDatas)}</p> */}
                  </div>
                  <div className="booking_content">
                    <p className="m-0 mb-1">Mode</p>
                    <p className="m-0">
                      <img className="me-1" src={lcl} />
                      {shipmentData.mode}
                    </p>
                  </div>
                  <div className="booking_content">
                    <p className="m-0 mb-1">Incoterm</p>
                    <p className="m-0 text-center">
                      <TruncateText text={shipmentData.tos} length={15} />
                    </p>
                  </div>
                  <div className="booking_content">
                    <p className="m-0 mb-1">
                      <span style={{ marginRight: "7px" }}>
                        <img src={co2}></img>
                      </span>
                      Emission
                    </p>

                    <p className="m-0 text-center">
                      {shipmentData.co_emission}
                    </p>
                  </div>
                </div>
                {/* stepper_box */}
                <div
                  className="booking_status_row"
                  style={{ position: "relative", margin: "20px 0px" }}
                >
                  <div
                    className="table-responsive dragging"
                    ref={stepbox}
                    id="tab"
                    onMouseDown={() => setIsDragging(true)}
                    onMouseUp={() => dragStop()}
                    onMouseMove={(e) => dragging(e)}
                  >
                    {milestones.length > 7 && (
                      <div className="arrow_icon">
                        {showLeftArrow && (
                          <IoIosArrowBack
                            size={17}
                            color="rgb(109 114 120)"
                            onClick={() => handleScrollLeft()}
                          />
                        )}
                      </div>
                    )}

                    {/* stepper to display each milestone */}

                    <Stepper milestones={milestones} />

                    {milestones?.length > 7 && (
                      <div className="arrow_icon">
                        {showRightArrow && (
                          <IoIosArrowForward
                            size={17}
                            color="rgb(109 114 120)"
                            onClick={() => handleScrollRight()}
                          />
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* <div className="estimated_row">
          <div className="estimated_header">
            <img src={co2} alt="" />
            <p className="m-0">Emissions</p>
            <p className="m-0">
              Estimated:<span className="ms-2">22 tons</span>
            </p>
          </div>
          <div className="estimated_body">
            <p className="m-0">
              Actual calculations will be available once the shipment is
              complete.
            </p>
          </div>
        </div> */}
        </Card>
        {/* </div> */}

        {/* Modals */}

        {/* <Modal isOpen={openTransmodal} width={"527px"} height={"585px"}>
          <>
            <TransactionModal handleClose={handleClose} />
          </>
        </Modal>
        <Modal isOpen={openCancelmodal} width={"563px"} height={"341.6px"}>
          <>
            <CancelBookingModal
              handleCancelClose={handleCancelClose}
              handleReqOpen={handleReqOpen}
            />
          </>
        </Modal>
        <Modal isOpen={openReqmodal} width={"563px"}>
          <>
            <CancelRequestModal handleReqClose={handleReqClose} />
          </>
        </Modal> */}
      </>
    </div>
  );
};

export default React.memo(ShipmentHeaderData);
