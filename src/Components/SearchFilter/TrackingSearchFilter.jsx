import React, { useState } from "react";
import { Input, Image, Row } from "antd";
import { FaArrowCircleRight } from "react-icons/fa";
import { searchIconSVG } from "../../assets";
import SeachFilterCSS from "./SearchFilterNew.module.css";
import { ErrorToastAlert } from "../Toast/Toast";
import { useSelector } from "react-redux";

const TrackingSearchFilter = ({ activeTab, tabs, onSubmit }) => {
  const [inputValue, setInputValue] = useState("");
  const { themeDetails } = useSelector((state) => state.Theme);

  const handleSubmit = () => {
    const { key } = tabs[activeTab];
    const trimmedValue = inputValue.trim();

    if (!trimmedValue) {
      ErrorToastAlert("Please enter a search value.");
      return;
    }
    const payload = { [key]: inputValue.trim() };
    onSubmit(payload);
    // setInputValue("");
  };

  return (
    <Row
      justify="space-between"
      style={{ width: "100%", display: "flex", alignItems: "center" }}
    >
      <Input
        placeholder={`Search ${tabs[activeTab].label}`}
        prefix={
          <Image
            src={searchIconSVG}
            alt="search"
            preview={false}
            style={{ marginTop: "-4px" }}
          />
        }
        style={{
          width: "100%",
          borderRadius: "6px",
          border: "2px solid #E7EAF0",
          boxShadow: "none",
        }}
        className={SeachFilterCSS["search-input"]}
        suffix={
          <FaArrowCircleRight
            size={20}
            style={{ color: themeDetails.primaryBackgroundColor }}
            role="button"
            onClick={handleSubmit}
          />
        }
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter") handleSubmit();
        }}
      />
    </Row>
  );
};

export default TrackingSearchFilter;
