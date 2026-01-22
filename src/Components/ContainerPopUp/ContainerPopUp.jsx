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

const Dialogs = styled(Dialog)({
  "& .MuiDialog-paper": {
    overflowY: "unset",
    width: "98%",
    height: "90vh",
  },
});

const ContainerPopUp = ({
  open,
  selectedBooking,
  selectedBookingData,
  closePopUp,
}) => {
  const [selectedShipment, setSelectedShipment] = useState(null);
  const [openShipmentSideNavBar, setOpenShipmentSideNavBar] = useState(false);
  const { themeDetails } = useSelector((state) => state.Theme);

  useEffect(() => {
    setOpenShipmentSideNavBar(true);
    if (open && selectedBookingData.length)
      setSelectedShipment(selectedBookingData[0]);
  }, [open]);
  return (
    <div>
      <Dialogs
        open={open}
        onClose={() => closePopUp(false)}
        aria-labelledby="responsive-dialog-title"
        id="container_popup"
        maxWidth={"xl"}
      >
        <DialogContent>
          <VscClose
            size={22}
            color="black"
            role="button"
            onClick={() => closePopUp(false)}
            style={{ position: "absolute", top: "0px", right: "10px" }}
          />
          {!openShipmentSideNavBar ? (
            <Button
              size={"small"}
              variant={"text"}
              style={{
                position: "absolute",
                top: "3.5vh",
                left: "-1vw",
                zIndex: 99999,
              }}
              onClick={(prev) => setOpenShipmentSideNavBar(true)}
            >
              <RxHamburgerMenu color={themeDetails.buttonColor} size={20} />
            </Button>
          ) : null}
          <div
            className="d-flex justify-between gap-3"
            style={{ width: "100%", height: "100%" }}
          >
            {openShipmentSideNavBar ? (
              <div
                className="shipmentSideNavBarContainer"
                style={{
                  width: "20%",
                  display: "block",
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
                  onClick={(prev) => setOpenShipmentSideNavBar(false)}
                >
                  <IoIosArrowDropleft
                    color={themeDetails.buttonColor}
                    size={25}
                  />
                </Button>
                <ShipmentSideNav
                  selectedBookingData={selectedBookingData}
                  selectedShipment={selectedShipment}
                  setSelectedShipment={setSelectedShipment}
                />
              </div>
            ) : null}
            {selectedBookingData.length && selectedShipment ? (
              <>
                <div
                  style={{
                    width: openShipmentSideNavBar ? "80%" : "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <ShipmentBody shipmentData={selectedShipment} />
                </div>
              </>
            ) : (
              <Card
                style={{
                  width: "100%",
                  border: "none",
                  textAlign: "center",
                }}
                className="m-auto p-0 mob_response ship_section"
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

export default React.memo(ContainerPopUp);
