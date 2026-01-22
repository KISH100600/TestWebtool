import React from "react";
import SailingSchedules from "../Shipments/SailingSchedules";

const SailingSchedulesContainer = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <div
        style={{
          width: "100%",
          backgroundColor: "rgb(248, 250, 252)",
        }}
      >
        <div
          style={{ width: "95vw", minHeight: "85vh" }}
          className="shipmentIndex pb-4 mx-auto"
        >
          <SailingSchedules fullSize />
        </div>
      </div>
    </div>
  );
};

export default SailingSchedulesContainer;
