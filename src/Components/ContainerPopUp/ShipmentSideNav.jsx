import { Grid } from "@mui/material";
import React, { useState } from "react";
import ShipmentNavCard from "./ShipmentNavCard";
import { Tabs } from "antd";
import { useSelector } from "react-redux";

const ShipmentSideNav = ({ selectedBookingData, setSelectedShipment }) => {
  const [selected, setSelected] = useState(0);
  const { statusWiseCount } = useSelector((state) => state.ViewContainer);
  const [activeTab, setActiveTab] = useState(
    statusWiseCount[0]?.["EXPORT"] ? "Export" : "Import"
  );
  const importCount = parseInt(statusWiseCount?.[0]?.EXPORT || 0);
  const exportCount = parseInt(statusWiseCount?.[0]?.IMPORT || 0);
  const transitCount = parseInt(statusWiseCount?.[0]?.TRANSIT || 0);

  const getFilteredData = (type) =>
    selectedBookingData.filter(
      (item) => item?.trade?.toLowerCase() === type.toLowerCase()
    );

  const handleChange = (key) => {
    setActiveTab(key);
    if (getFilteredData(key)?.length > 0) {
      setSelectedShipment(getFilteredData(key)?.[0]);
      setSelected(0);
    } else {
      setSelectedShipment(null);
    }
  };

  const renderCards = (type) => {
    const data = getFilteredData(type);
    if (!data.length) {
      return (
        <Grid span={12}>
          <p style={{ textAlign: "center", color: "gray" }}>
            No {type.toLowerCase()} shipments available.
          </p>
        </Grid>
      );
    }
    return data.map((item, index) => (
      <Grid span={12} key={index}>
        <ShipmentNavCard
          item={item}
          setShipmentData={setSelectedShipment}
          index={index}
          selected={selected}
          setSelected={setSelected}
        />
      </Grid>
    ));
  };

  const tabs =
    importCount > 0
      ? [
          {
            key: "export",
            label: `Import (${importCount})`,
            children: renderCards("EXPORT"),
          },
          {
            key: "transit",
            label: `Transhipment (${transitCount})`,
            children: renderCards("TRANSIT"),
          },
        ]
      : [
          {
            key: "import",
            label: `Export (${exportCount})`,
            children: renderCards("IMPORT"),
          },
          {
            key: "transit",
            label: `Transhipment (${transitCount})`,
            children: renderCards("TRANSIT"),
          },
        ];

  return (
    <Tabs
      tabPosition="top"
      defaultActiveKey="import"
      activeKey={activeTab.toLowerCase()}
      onChange={(key) => handleChange(key)}
      style={{ width: "100%" }}
      centered
      items={tabs}
    ></Tabs>
  );
};

export default React.memo(ShipmentSideNav);
