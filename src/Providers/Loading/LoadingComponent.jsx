import React from "react";
import { ShipGif } from "../../assets";
export const LoadingAnimation = () => (
  <img
    alt="Loading..."
    src={ShipGif}
    style={{ width: "25vh", height: "25vh" }}
  />
);
const LoadingComponent = React.memo(() => {
  return (
    <div style={overlayStyle}>
      <LoadingAnimation />
    </div>
  );
});

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  height: "100vh",
  width: "100vw",
  backgroundColor: "rgba(255, 255, 255, 0.6)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 9999,
};

export default LoadingComponent;
