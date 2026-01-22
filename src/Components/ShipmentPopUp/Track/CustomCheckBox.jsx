import React from "react";
import { useSelector } from "react-redux";
import "./CustomCheckBox.css";

const CustomCheckBox = ({ children, styleofChild, ...props }) => {
  const { themeDetails } = useSelector((state) => state.Theme);

  return (
    <label
      className="containers"
      style={{
        fontSize: "15px",
        color: "#666",
        "--checkbox-checked-color": themeDetails.buttonColor, // set CSS variable dynamically
      }}
    >
      <div className="checkerbox">
        <input type="checkbox" className="hide_default" {...props} />
        <span className="checkmark"></span>
      </div>
      <div className="child ms-4" style={styleofChild}>
        {children}
      </div>
    </label>
  );
};

export default CustomCheckBox;
