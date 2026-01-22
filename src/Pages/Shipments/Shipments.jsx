import "./Shipments.css";
import { useSelector } from "react-redux";
import AllShipments from "./AllShipments";
import { isAgent } from "../../Configs/App.config";
import AgentShipments from "./AgentShipments";

const ShipmentsHome = () => {
  const { loginUserData } = useSelector((state) => state.Login);

  return (
    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <div
        style={{
          width: "100%",
          backgroundColor: "rgb(248, 250, 252)",
          // marginTop: "2vh",
        }}
      >
        {isAgent(loginUserData) ? <AgentShipments /> : <AllShipments />}
      </div>
    </div>
  );
};

export default ShipmentsHome;
