import "./Containers.css";
import { useSelector } from "react-redux";
import DSRReport from "./DSRReport";
import AllContainers from "./AllContainers";

const ContainersHome = () => {
  const { showText } = useSelector((state) => state.Global);

  return (
    <>
      <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
        <div
          style={{
            width: "100%",
            backgroundColor: "rgb(248, 250, 252)",
            minHeight: "85vh",
          }}
        >
          {!showText ? (
            <AllContainers />
          ) : (
            <div
              style={{ width: "95vw" }}
              className="shipmentIndex pb-4 mx-auto"
            >
              <DSRReport />
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ContainersHome;
