import { Card } from "antd";
import React, { useEffect, useState } from "react";
import ShipmentSummary from "./ShipmentSummary";
import StepperColumn from "./StepperColumn";
import QuoteDetails from "./QuoteDetails";
import ShipmentDocuments from "./ShipmentDocuments";
import styled from "styled-components";
import StepperColumnContainer from "./StepperColumnContainer";
import ProgressButton from "../Button/ProgressButton";
import AirShipmentSummary from "./Air/AirShipmentSummary";
import AirMilestones from "./Air/AirMilestones";
import { Autocomplete, Button, TextField } from "@mui/material";
import CarbonEmissionSummary from "./CarbonEmission/CarbonEmissionSummary";
import { useDispatch, useSelector } from "react-redux";
import { isAgent } from "../../Configs/App.config";
import DocumentUpload from "./Components/DocumentUpload";
import { agentDocumentUploadRequest } from "../../Redux/Actions/BookingAction";
import ShipmentOrderMilestone from "./ShipmentOrderMilestone";
import StepperColumnNonAuth from "./StepperColumnNonAuth";

const ShipmentBody = ({ shipmentData, selectedBooking, hideDocumentsTab }) => {
  const {
    documents,
    destinationMilestones,
    originMilestones,
    freightMilestones,
    shipmentSummary,
    trackingEvents: trackingDetails,
    airTrackingEvents,
    co2eSummary,
  } = shipmentData;
  const [selectedContainer, setSelectedContainer] = useState({});
  const [openDocumentPopUp, setOpenDocumentPopUp] = useState(false);
  const containerOptions = trackingDetails.map((c) => ({
    label: c.containerNumber,
    value: c,
  }));
  const { themeDetails } = useSelector((state) => state.Theme);
  const { loginUserData } = useSelector((state) => state.Login);

  const StyledCard = styled(Card)`
    .ant-card-head .ant-tabs-ink-bar {
      background-color: ${themeDetails.primaryBackgroundColor} !important;
    }
  `;
  const tabListNoTitle = [
    // {
    //   key: 'PendingActions',
    //   label: 'Pending Actions',
    // },
    {
      key: "Milestones",
      label: "Milestones",
    },
    ...(!isAgent(loginUserData)
      ? [
          !hideDocumentsTab && {
            key: "ShipmentOrderMilestone",
            label: "Order Milestones",
          },
          selectedBooking["mode"] !== "Air" && {
          key: "ContainerMilestones",
          label: "Container Milestones",
        },
        ]
      : []),
    ...(selectedBooking["mode"] == "Air"
      ? [
          {
            label: "Air Milestones",
            key: "AirMilestones",
          },
          !hideDocumentsTab && {
            key: "AirShipmentSummary",
            label: "Shipment Summary",
          },
        ]
      : [
          !hideDocumentsTab && {
            key: "ShipmentSummary",
            label: "Shipment Summary",
          },
        ]),
    // {
    //   key: 'QuoteDetails',
    //   label: 'Quote Details',
    // },
    !hideDocumentsTab && {
      key: "Documents",
      label: "Documents",
    },
  ];
  const contentListNoTitle = {
    ...(selectedBooking["mode"] == "Air"
      ? {
          AirShipmentSummary: (
            <AirShipmentSummary shipmentSummary={shipmentSummary} />
          ),
          Documents: (
            <ShipmentDocuments
              documents={documents}
              selectedBooking={selectedBooking}
            />
          ),
          AirMilestones: (
            <div style={{ display: "flex" }}>
              <div style={{ width: "100%" }}>
                {airTrackingEvents ? (
                  <AirMilestones
                    airDetails={airTrackingEvents}
                    step={airTrackingEvents["movements"]}
                  />
                ) : null}
              </div>
            </div>
          ),
        }
      : {
          ShipmentSummary: (
            <ShipmentSummary shipmentSummary={shipmentSummary} />
          ),
          ContainerMilestones: (
            <div>
              {trackingDetails.length <= 5 ? (
                <div
                  style={{
                    display: "flex",
                    gap: "11px",
                  }}
                >
                  {trackingDetails.map((c, index) => (
                    <Button
                      key={"containersButton" + index}
                      onClick={() => setSelectedContainer(c)}
                      size="small"
                      style={{
                        backgroundColor:
                          selectedContainer?.containerNumber ===
                            c.containerNumber &&
                          selectedContainer?.type === c.type
                            ? themeDetails.primaryBackgroundColor
                            : "#e0e0e0",
                        color:
                          selectedContainer?.containerNumber ===
                            c.containerNumber &&
                          selectedContainer?.type === c.type
                            ? "#ffffff"
                            : "#000000",
                        fontSize: "12px",
                        textTransform: "none",
                        paddingInline: "2vw",
                      }}
                    >
                      {`${c.containerNumber}`}
                    </Button>
                  ))}
                </div>
              ) : (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <Autocomplete
                    options={containerOptions}
                    value={
                      selectedContainer
                        ? {
                            label: selectedContainer.containerNumber,
                            value: selectedContainer,
                          }
                        : null
                    }
                    onChange={(e, selectedOption) => {
                      if (selectedOption) {
                        setSelectedContainer(selectedOption.value);
                      } else {
                        setSelectedContainer(null);
                      }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label="Select Container"
                        size="small"
                        InputLabelProps={{ style: { fontSize: "15px" } }}
                      />
                    )}
                    sx={{ width: 240 }}
                    isOptionEqualToValue={(option, value) =>
                      option.label === value.label
                    }
                  />
                </div>
              )}
              <div className="mt-3">
                {selectedContainer ? (
                  <StepperColumnContainer
                    step={selectedContainer.eventdetails}
                  />
                ) : null}
              </div>
            </div>
          ),
        }),
    QuoteDetails: <QuoteDetails />,
    // PendingActions: <PendingActionsBase />,
    // PendingActions: <TabBase />,
    Documents: (
      <ShipmentDocuments
        documents={documents}
        selectedBooking={selectedBooking}
      />
    ),
    CarbonEmissionSummary: <CarbonEmissionSummary co2eSummary={co2eSummary} />,
    ShipmentOrderMilestone: (
      <ShipmentOrderMilestone shipmentSummary={shipmentSummary} />
    ),
    // Milestones: (
    //   <>
    //     <p
    //       style={{
    //         fontWeight: "600",
    //         fontSize: "15px",
    //         lineHeight: "17px",
    //         letterSpacing: ".01em",
    //         margin: "15px 0px",
    //       }}
    //     >
    //       Origin Milestones
    //     </p>
    //     <StepperColumn step={originMilestones} />

    //     <p
    //       style={{
    //         fontWeight: "600",
    //         fontSize: "15px",
    //         lineHeight: "17px",
    //         letterSpacing: ".01em",
    //         margin: "15px 0px",
    //       }}
    //     >
    //       Transit Milestones
    //     </p>
    //     <StepperColumn step={freightMilestones} />

    //     <p
    //       style={{
    //         fontWeight: "600",
    //         fontSize: "15px",
    //         lineHeight: "17px",
    //         letterSpacing: ".01em",
    //         margin: "15px 0px",
    //       }}
    //     >
    //       Destination Milestones
    //     </p>
    //     <StepperColumn step={destinationMilestones} />
    //   </>
    // ),
    Milestones: (
      <div style={{ display: "flex" }}>
        <div style={{ width: "33%" }}>
          <p
            style={{
              fontWeight: "600",
              fontSize: "15px",
              lineHeight: "17px",
              letterSpacing: ".01em",
              margin: "15px 0px",
            }}
          >
            Origin Milestones
          </p>
          {hideDocumentsTab ? (
            <StepperColumnNonAuth step={originMilestones} />
          ) : (
            <StepperColumn
              step={originMilestones}
              fullEditStatus={selectedBooking.trade == "Import"}
            />
          )}
        </div>
        <div style={{ width: "33%" }}>
          <p
            style={{
              fontWeight: "600",
              fontSize: "15px",
              lineHeight: "17px",
              letterSpacing: ".01em",
              margin: "15px 0px",
            }}
          >
            Transit Milestones
          </p>
          {hideDocumentsTab ? (
            <StepperColumnNonAuth step={freightMilestones} />
          ) : (
            <StepperColumn
              step={freightMilestones}
              importData={selectedBooking.trade == "Export"}
              exportData={selectedBooking.trade == "Import"}
            />
          )}
        </div>
        <div style={{ width: "33%" }}>
          <p
            style={{
              fontWeight: "600",
              fontSize: "15px",
              lineHeight: "17px",
              letterSpacing: ".01em",
              margin: "15px 0px",
            }}
          >
            Destination Milestones
          </p>
          {hideDocumentsTab ? (
            <StepperColumnNonAuth step={destinationMilestones} />
          ) : (
            <StepperColumn
              step={destinationMilestones}
              fullEditStatus={selectedBooking.trade == "Export"}
            />
          )}
        </div>
      </div>
    ),
  };
  const [activeTabKey, setActiveTabKey] = useState("Milestones");
  const onTabChange = (key) => {
    setActiveTabKey(key);
  };
  const handleTrackingClick = () => {
    window.open(
      selectedContainer.trackingUrl,
      "trackingPopup",
      "resizable=yes,scrollbars=yes,width=1000,height=600"
    );
  };
  useEffect(() => {
    if (trackingDetails.length) setSelectedContainer(trackingDetails[0]);
  }, []);
  const openDocumentUpPopup = () => {
    setOpenDocumentPopUp(true);
  };
  const dispatch = useDispatch();
  const { selectedBookingdata } = useSelector((state) => state.ViewBooking);
  const saveDocumentsUpload = (dataArray = []) => {
    const data = dataArray.map((item) => ({
      shipmentUid: shipmentSummary.shipment,
      sourceId: shipmentSummary.id,
      companyId: shipmentSummary.companyId,
      branchId: shipmentSummary.branchId,
      groupCompanyId: shipmentSummary.groupCompanyId,
      documentTypeId: item.docType.typeId,
      documentTypeName: item.docType.typeName,
      refNo: item.docRefNo,
      documentName: item.docName,
      file: item.docData,
    }));
    dispatch(
      agentDocumentUploadRequest({ data, selectedBooking: selectedBookingdata })
    );
  };
  return (
    <div>
      <StyledCard
        style={{
          width: "100%",
          boxShadow: "0px 6px 18px 0px #0000001A",
        }}
        className="mx-auto p-0 mb-4 shipment_table_section"
        tabList={tabListNoTitle}
        activeTabKey={activeTabKey}
        onTabChange={onTabChange}
        tabProps={{
          size: "middle",
        }}
      >
        {contentListNoTitle[activeTabKey]}
        {!isAgent(loginUserData) && selectedBooking["mode"] != "Air" ? (
          <div
            style={{
              position: "absolute",
              top: "0.6rem",
              right: "1.375rem",
            }}
          >
            <ProgressButton
              label="View Tracking"
              loadingStatus={false}
              onClick={handleTrackingClick}
              size={16}
              color="#ffffff"
              type="button"
              disabled={!selectedContainer.trackingUrl}
              fullWidth={true}
            />
          </div>
        ) : null}
        {activeTabKey == "Documents" && isAgent(loginUserData) ? (
          <div
            style={{
              position: "absolute",
              top: "0.6rem",
              right: "1.375rem",
            }}
          >
            <ProgressButton
              label="Upload Document"
              loadingStatus={false}
              onClick={openDocumentUpPopup}
              size={16}
              color="#ffffff"
              type="button"
              fullWidth={true}
            />
            <DocumentUpload
              open={openDocumentPopUp}
              close={() => setOpenDocumentPopUp(null)}
              onSave={(data) =>
                saveDocumentsUpload(JSON.parse(JSON.stringify(data)))
              }
            />
          </div>
        ) : null}
      </StyledCard>
    </div>
  );
};

export default React.memo(ShipmentBody);
