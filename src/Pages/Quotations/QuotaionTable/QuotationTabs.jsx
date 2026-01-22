import { useState, useEffect, useCallback } from "react";
import { Tabs, Row, Col, Image } from "antd";
import "../../Shipments/Shipments.css";
import { useDispatch, useSelector } from "react-redux";
import { CaretDownOutlined } from "@ant-design/icons";
import cal from "../../../assets/calVector.svg";
import {
  getQuotationList,
  resetQuotationData,
  filterQuotationDataData,
} from "../../../Redux/Actions/QuotationAction";
import FilterableTable from "../../../Components/FilterableTable/FilterableTable";

const QuotationTabs = () => {
  const dispatch = useDispatch();
  const {
    quotationList,
    quotationHeaderData,
    statusWiseCount,
    filteredQuotationList,
  } = useSelector((state) => state.QuotationList);
  const [activeKey, setActiveKey] = useState("1");

  const [selectedDropdownItem, setSelectedDropdownItem] =
    useState("Past 30 Days");

  const tabs = [
    {
      label: `All Quotations (${statusWiseCount.all || 0})`,
      key: "1",
    },
    {
      label: `Active (${statusWiseCount.active || 0})`,
      key: "2",
    },
    {
      label: `Booked (${statusWiseCount.booked || 0})`,
      key: "3",
    },
    {
      label: `Expired (${statusWiseCount.expired || 0})`,
      key: "4",
    },
    {
      label: `Requested (${statusWiseCount.requested || 0})`,
      key: "5",
    },
  ];
  //for tab change according to show display showmore button

  // useEffect(() => {
  //   if (activeKey && schedule) {
  //     if (Number(activeKey) === 1 && Number(schedule?.all) > 10) {
  //       setshowMore(true);
  //     } else if (Number(activeKey) === 2 && Number(schedule?.active) > 10) {
  //       setshowMore(true);
  //     } else if (Number(activeKey) === 3 && Number(schedule?.booked) > 10) {
  //       setshowMore(true);
  //     } else if (Number(activeKey) === 4 && Number(schedule?.expired) > 10) {
  //       setshowMore(true);
  //     } else if (Number(activeKey) === 5 && Number(schedule?.requested) > 10) {
  //       setshowMore(true);
  //     } else {
  //       setshowMore(false);
  //     }
  //   }

  //   setshowAllData(false);
  //   setscrollHeight("685px");
  // }, [activeKey && schedule]);

  const valueTemplate = () => {
    return (
      <div>
        <Image
          src={cal}
          alt="cal"
          style={{
            width: "12px",
            height: "12px",
            marginTop: "-2px",
            marginRight: "7px",
          }}
        />
        <span
          style={{
            color: "#495A6E",
            fontWeight: "400",
            fontSize: "13px",
            lineHeight: "19px",
            letterSpacing: "1%",
            textAlign: "center",
          }}
        >
          {selectedDropdownItem}
        </span>
        <CaretDownOutlined className="ms-1" style={{ color: "#67788E" }} />
      </div>
    );
  };

  const [filterDays, setFilterDays] = useState(30);

  const getQuotationData = (value) => {
    setFilterDays(value);
    dispatch(getQuotationList(value));
  };
  useEffect(() => {
    dispatch(getQuotationList(filterDays));

    return () => {
      resetQuotationData();
    };
  }, []);

  const filterData = useCallback(
    (status) => {
      if (status === "All") {
        dispatch(filterQuotationDataData(quotationList));
      } else {
        dispatch(
          filterQuotationDataData(
            quotationList.filter((item) => status.includes(item.status))
          )
        );
      }
    },
    [quotationList, dispatch]
  );
  const onChange = (newValue) => {
    setActiveKey(newValue);

    switch (newValue) {
      case "1":
        filterData("All");
        break;
      case "2":
        filterData(["Active"]);
        break;
      case "3":
        filterData(["Booked"]);
        break;
      case "4":
        filterData(["Expired"]);
        break;
      case "5":
        filterData(["Requested"]);
        break;

      default:
        filterData("All");
    }
  };

  return (
    <div
      className="mx-auto"
      style={{
        minWidth: "1255px",
        borderRadius: "8px",
      }}
    >
      <Row style={{ borderRadius: "8px" }}>
        <Col
          span={24}
          style={{
            backgroundColor: "#F8FAFC",
            borderRadius: "8px 8px 0px 0px",
            border: "1px solid #f0f0f0",
            borderBottom: "0px",
          }}
        >
          <Row justify="space-between" style={{ height: "57px" }}>
            <Col span={20}>
              <Tabs
                activeKey={activeKey}
                onChange={onChange}
                items={tabs}
              ></Tabs>
            </Col>
          </Row>
        </Col>
        <Col
          span={24}
          style={{
            padding: "20px",
            backgroundColor: "white",
            borderRadius: "0px 0px 8px 8px",
            border: "1px solid #f0f0f0",
            minHeight: "70vh",
          }}
        >
          {/* <QuotationTable
            filterData={filteredData}
            selectedStatus={selectedStatus}
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            setActiveKey={setActiveKey}
            selectedDropdownItem={selectedDropdownItem}
            setSelectedDropdownItem={setSelectedDropdownItem}
            setHighlightShipmentCard={setHighlightShipmentCard}
            selectedDataToPatch={selectedDataToPatch}
            setSelectedDataToPatch={setSelectedDataToPatch}
            showMore={showMore}
            showAllData={showAllData}
            setshowAllData={setshowAllData}
            scrollHeight={scrollHeight}
            setscrollHeight={setscrollHeight}
            popoverVisible={popoverVisible}
            setPopoverVisible={setPopoverVisible}
            filterValue={filterValue}
            globalFilter={globalFilter}
            setGlobalFilter={setGlobalFilter}
          /> */}
          {quotationList.length ? (
            <FilterableTable
              tableBodyData={filteredQuotationList}
              displayHeaders={quotationHeaderData}
              fileName={"Quotations"}
              getData={(val) => getQuotationData(val)}
              durationPicker={true}
              selectedDuration={filterDays}
              setSelectedDuration={setFilterDays}
              showSave={true}
              // displayModal={displayModal}
            />
          ) : null}
        </Col>
      </Row>
    </div>
  );
};

export default QuotationTabs;
