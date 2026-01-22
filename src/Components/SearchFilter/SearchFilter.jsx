import React, { useCallback, useState } from "react";
import { Row, Col, Input, Image } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import { Dialog, DialogContent } from "@mui/material";
import { FaArrowCircleRight } from "react-icons/fa";
import { searchIconSVG } from "../../assets";
import SeachFilterCSS from "./SearchFilterNew.module.css";
import { ErrorToastAlert } from "../Toast/Toast";
import { LuRefreshCw } from "react-icons/lu";
import { useSelector } from "react-redux";

const SearchFilter = ({
  searchableData = [],
  setFilteredData,
  customSort,
  customSortAction,
  refresh,
  hideRefresh,
}) => {
  const [notfoundmodal, setNotfoundmodal] = useState(false);
  const [searchvalue, setSearchvalue] = useState("");
  const { themeDetails } = useSelector((state) => state.Theme);

  const handleSubmit = useCallback((e) => {
    if (e.key === "Enter" || e.type === "click") {
      if (!searchvalue) {
        setFilteredData(searchableData);
      } else {
        const filteredData = searchableData.filter((item) =>
          Object.keys(item).some((keyItem) =>
            item[keyItem]?.toString().includes(searchvalue.toString())
          )
        );

        if (filteredData.length) {
          if (customSort) {
            customSortAction(filteredData[0]);
          } else {
            setFilteredData(filteredData);
          }
        } else {
          ErrorToastAlert("Searched Data Not Found!");
          setFilteredData(searchableData);
        }
      }
    }
  });

  const Notfoundpopup = () => {
    return (
      <Dialog open={notfoundmodal} onClose={() => setNotfoundmodal(false)}>
        <DialogContent>
          <p>Data Not found !</p>
        </DialogContent>
      </Dialog>
    );
  };
  return (
    <>
      <Row
        justify="space-between"
        className="w-full "
        style={{ width: "100%", display: "flex", alignItems: "center" }}
      >
        {/* <Col > */}
        <Input
          placeholder="Search"
          prefix={
            <Image
              src={searchIconSVG}
              alt="search"
              style={{ marginTop: "-4px" }}
              className="pe-1"
            />
          }
          className={SeachFilterCSS["search-input"]}
          style={{
            width: "90%",
            // height: "36px",
            borderRadius: "6px",
            border: "2px solid #E7EAF0",
            // padding: "9px",
            boxShadow: "none",
          }}
          suffix={
            <FaArrowCircleRight
              size={20}
              style={{ color: themeDetails.buttonColor }}
              // color="#0DA3DE"
              role="button"
              onClick={(e) => handleSubmit(e)}
            />
          }
          value={searchvalue}
          onChange={(e) => setSearchvalue(e.target.value)}
          onKeyDown={(e) => handleSubmit(e)}
        />
        {!hideRefresh && (
          <LuRefreshCw
            onClick={refresh}
            style={{ cursor: "pointer" }}
            size={20}
            color={themeDetails.buttonColor}
          />
        )}
        {/* </Col> */}
      </Row>
    </>
  );
};

export default React.memo(SearchFilter);
