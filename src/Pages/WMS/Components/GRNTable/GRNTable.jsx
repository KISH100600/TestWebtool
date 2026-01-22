import { useEffect, useState } from "react";
import { Col } from "antd";
import FilterableTable from "../../../../Components/FilterableTable/FilterableTable";
import { useDispatch, useSelector } from "react-redux";
import {
  changeGrnHeader,
  GetGRNSummary,
  ResetGRNSummary,
} from "../../../../Redux/Actions/WMSAction";
import moment from "moment";
import dayjs from "dayjs";

const GRNTable = () => {
  const [fromDate, setFromDate] = useState(
    moment(new Date()).subtract(30, "days").format("YYYY-MM-DD")
  );
  const [toDate, setToDate] = useState(moment(new Date()).format("YYYY-MM-DD"));
  const { grnSummaryData, grnHeaderData } = useSelector((state) => state.WMS);
  const dispatch = useDispatch();

  useEffect(() => {
    getData(fromDate, toDate);
    return () => {
      dispatch(ResetGRNSummary());
    };
  }, []);
  const getData = (fromDate, toDate) => {
    dispatch(
      GetGRNSummary({
        toDate,
        fromDate,
      })
    );
  };

  return (
    <div>
      <div>
        <Col
          span={24}
          style={{
            backgroundColor: "white",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          <FilterableTable
            tableBodyData={grnSummaryData}
            displayHeaders={grnHeaderData}
            changeHeader={(val) => dispatch(changeGrnHeader(val))}
            rangePicker={true}
            startDate={dayjs(fromDate)}
            endDate={dayjs(toDate)}
            exportOption={true}
            fileName={"GrnSummary"}
            getData={getData}
            setStartDate={setFromDate}
            setEndDate={setToDate}
            exportPdf
            showSave={true}
          />
        </Col>
      </div>
    </div>
  );
};

export default GRNTable;
