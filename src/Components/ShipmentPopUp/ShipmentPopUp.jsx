import { Button, Dialog, DialogContent, styled } from "@mui/material";
import { VscClose } from "react-icons/vsc";
import ShipmentSideNav from "./ShipmentSideNav";
import ShipmentBody from "./ShipmentBody";
import "./ShipmentHeader.css";
import ShipmentHeaderData from "./ShipmentHeaderData";
import { Card } from "antd";
import React, { useEffect, useState } from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosArrowDropleft } from "react-icons/io";
import { useSelector } from "react-redux";
import DateUpdatePopUp from "./Components/DateUpdatePopUp";

const Dialogs = styled(Dialog)({
  "& .MuiDialog-paper": {
    overflowY: "unset",
    width: "98%",
    height: "90vh",
  },
});

const ShipmentPopUp = ({
  open,
  selectedBooking,
  selectedBookingData,
  closePopUp,
  hideDocumentsTab,
}) => {
  const [multipleRecords, setMultipleRecords] = useState(false);
  const [selectedShipmentDetails, setSelectedShipmentDetails] = useState(null);
  const [openShipmentSideNavBar, setOpenShipmentSideNavBar] = useState(false);
  const { themeDetails } = useSelector((state) => state.Theme);

  useEffect(() => {
    if (selectedBookingData?.length > 1) {
      setMultipleRecords(true);
      setOpenShipmentSideNavBar(true);
    } else {
      setMultipleRecords(false);
      setOpenShipmentSideNavBar(false);
    }
    if (open && selectedBookingData?.length)
      setSelectedShipmentDetails(selectedBookingData[0]);
  }, [open]);

  return (
    <div>
      <Dialogs
        open={open}
        onClose={() => closePopUp(false)}
        aria-labelledby="responsive-dialog-title"
        id="edit_profile_modal_section"
        maxWidth={"xl"}
      >
        <DialogContent>
          <VscClose
            size={22}
            color="black"
            onClick={() => closePopUp(false)}
            style={{
              position: "absolute",
              top: "0px",
              right: "10px",
              cursor: "pointer",
            }}
          />
          {multipleRecords && !openShipmentSideNavBar ? (
            <Button
              size={"small"}
              variant={"text"}
              style={{
                position: "absolute",
                top: "3.5vh",
                left: "-1vw",
                zIndex: 99999,
              }}
              onClick={() => setOpenShipmentSideNavBar(true)}
            >
              <RxHamburgerMenu
                color={themeDetails.primaryBackgroundColor}
                size={20}
              />
            </Button>
          ) : null}
          <div
            className="d-flex justify-between gap-3"
            style={{ width: "100%" }}
          >
            {selectedBookingData?.length && selectedShipmentDetails ? (
              <>
                {openShipmentSideNavBar ? (
                  <div
                    className="shipmentSideNavBarContainer"
                    style={{
                      width: multipleRecords ? "20%" : "0",
                      display: multipleRecords ? "block" : "none",
                    }}
                  >
                    <Button
                      size={"small"}
                      variant={"text"}
                      style={{
                        position: "absolute",
                        top: "1vh",
                        right: "-2.5vw",
                        zIndex: 99999,
                      }}
                      onClick={() => setOpenShipmentSideNavBar(false)}
                    >
                      <IoIosArrowDropleft
                        color={themeDetails.primaryBackgroundColor}
                        size={25}
                      />
                    </Button>
                    <ShipmentSideNav
                      selectedBookingData={selectedBookingData}
                      selectedShipment={selectedShipmentDetails}
                      setSelectedShipment={setSelectedShipmentDetails}
                    />
                  </div>
                ) : null}

                <div
                  style={{
                    width: openShipmentSideNavBar ? "80%" : "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <ShipmentHeaderData
                    shipmentDataPOMS={selectedShipmentDetails}
                    shipmentSummary={
                      hideDocumentsTab
                        ? selectedShipmentDetails["shipmentSummary"]
                        : selectedBooking
                    }
                    milestones={selectedShipmentDetails["milestones"]}
                    co2Info={selectedShipmentDetails["co2e"]}
                  />
                  <ShipmentBody
                    shipmentData={selectedShipmentDetails}
                    selectedBooking={
                      hideDocumentsTab
                        ? selectedShipmentDetails["shipmentSummary"]
                        : selectedBooking
                    }
                    hideDocumentsTab={hideDocumentsTab}
                  />
                </div>
              </>
            ) : (
              <Card
                style={{
                  width: "100%",
                  border: "none",
                  textAlign: "center",
                }}
                className="mx-auto p-0 mob_response ship_section"
                id="mobile_margin"
              >
                <h2>Details are not available!</h2>
              </Card>
            )}
          </div>
        </DialogContent>
      </Dialogs>
    </div>
  );
};

export default React.memo(ShipmentPopUp);
