import { useDispatch } from "react-redux";
import POMSDSR from "./POMSDSR";
import AllPOMS from "./AllPOMS";
import { useState } from "react";

const POMS = () => {
  const [showDSR, setShowDSR] = useState(false);
  return (
    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <div
        style={{
          width: "100%",
          backgroundColor: "rgb(248, 250, 252)",
        }}
      >
        {!showDSR ? (
          <AllPOMS setShowDSR={setShowDSR} />
        ) : (
          <POMSDSR setShowDSR={setShowDSR} />
        )}
      </div>
    </div>
  );
};

export default POMS;
