import { Card } from "antd";
import React, { useState } from "react";
import ShipmentSummary from "./ShipmentSummary";
import StepperColumn from "./StepperColumn";
import QuoteDetails from "./QuoteDetails";
import ShipmentDocuments from "./ShipmentDocuments";

const ShipmentBody = ({ shipmentData }) => {
  const {
    documents,
    milestone_destination,
    milestone_origin,
    milestone_transit,
    total_weight,
    total_volume,
    package_type,
    no_of_units,
    cargo_ready_date,
    cargo_type,
    hs_code,
    no_of_containers,
    container_no,
    shipper_name,
    consignee_name,
    notify_name,
    billing_party_name,
    is_import_clearance,
    cargo_pickup,
    cargo_insurance,
    is_export_clearance,
    door_delivery,
    commodity_name,
    spl_requirements,
  } = shipmentData;

  const tabListNoTitle = [
    // {
    //   key: 'PendingActions',
    //   label: 'Pending Actions',
    // },
    {
      key: "Milestones",
      label: "Milestones",
    },
    {
      key: "MilestonesNew",
      label: "Milestones New",
    },
    {
      key: "ShipmentSummary",
      label: "Shipment Summary",
    },
    // {
    //   key: 'QuoteDetails',
    //   label: 'Quote Details',
    // },
    {
      key: "Documents",
      label: "Documents",
    },
  ];
  const contentListNoTitle = {
    // PendingActions: <PendingActionsBase />,
    // PendingActions: <TabBase />,
    ShipmentSummary: (
      <ShipmentSummary
        shipmentSummary={{
          totalWeight: total_weight,
          totalVolume: total_volume,
          packageType: package_type,
          noOfUnits: no_of_units,
          cargoType: cargo_type,
          cargoReadyDate: cargo_ready_date,
          hsCode: hs_code,
          noOfContainers: no_of_containers,
          containerNumber: container_no,
          shipper: shipper_name,
          consignee: consignee_name,
          notify: notify_name,
          billing: billing_party_name,
          importClearance: is_import_clearance,
          cargoPickup: cargo_pickup,
          cargoInsurance: cargo_insurance,
          isExportClearance: is_export_clearance,
          doorDelivery: door_delivery,
          commodityDescription: commodity_name,
          splRequirements: spl_requirements,
        }}
      />
    ),
    QuoteDetails: <QuoteDetails />,
    Documents: <ShipmentDocuments documents={documents} />,
    Milestones: (
      <>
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
        <StepperColumn step={milestone_origin} />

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
        <StepperColumn step={milestone_transit} />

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
        <StepperColumn step={milestone_destination} />
      </>
    ),
    MilestonesNew: (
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
          <StepperColumn step={milestone_origin} />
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
          <StepperColumn step={milestone_transit} />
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
          <StepperColumn step={milestone_destination} />
        </div>
      </div>
    ),
  };
  const [activeTabKey, setActiveTabKey] = useState("Milestones");
  const onTabChange = (key) => {
    setActiveTabKey(key);
  };
  return (
    <div>
      <Card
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
      </Card>
    </div>
  );
};

export default React.memo(ShipmentBody);
