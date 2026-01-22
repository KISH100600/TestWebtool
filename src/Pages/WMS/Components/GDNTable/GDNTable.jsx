import { Col } from "antd";
import { useEffect, useState } from "react";
import FilterableTable from "../../../../Components/FilterableTable/FilterableTable";
import { useDispatch, useSelector } from "react-redux";
import {
  changeGdnHeader,
  GetGDNSummary,
  ResetGDNSummary,
} from "../../../../Redux/Actions/WMSAction";
import dayjs from "dayjs";
import moment from "moment";

const GDNTable = () => {
  const [fromDate, setFromDate] = useState(
    moment(new Date()).subtract(30, "days").format("YYYY-MM-DD")
  );
  const [toDate, setToDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const { gdnSummaryData, gdnHeaderData } = useSelector((state) => state.WMS);
  const dispatch = useDispatch();

  useEffect(() => {
    getData(fromDate, toDate);

    return () => {
      dispatch(ResetGDNSummary());
    };
  }, []);
  const getData = (fromDate, toDate) => {
    dispatch(GetGDNSummary({ fromDate, toDate }));
  };
  return (
    <div>
      <Col
        span={24}
        style={{
          // padding: "20px",
          backgroundColor: "white",
          borderRadius: "8px",
          overflow: "hidden",
        }}
      >
        <FilterableTable
          tableBodyData={gdnSummaryData}
          displayHeaders={gdnHeaderData}
          changeHeader={(val) => dispatch(changeGdnHeader(val))}
          rangePicker={true}
          startDate={dayjs(fromDate)}
          endDate={dayjs(toDate)}
          exportOption={true}
          fileName={"GDNSummary"}
          getData={getData}
          setStartDate={setFromDate}
          setEndDate={setToDate}
          exportPdf
          showSave={true}
        />
      </Col>
    </div>
  );
};

export default GDNTable;
