import { Card, Row, Col, Tooltip } from "antd";
import CountryFlag from "../Core-Components/CountryFlag";
import { FaArrowRightLong } from "react-icons/fa6";
import TruncateText from "../TruncateText/TruncateText";
import "./ShipmentSideNav.css";

const ShipmentNavCard = ({
  item,
  setShipmentData,
  index,
  selected,
  setSelected,
}) => {
  return (
    <Card
      className="shipment__sidebarcard p-0"
      style={{
        marginBottom: 3,
        background: index === selected ? "#b9dcff" : "white",
        cursor: "pointer",
        boxShadow:
          index === selected
            ? "rgba(0, 0, 0, 0.16) 0px 3px 6px, rgba(0, 0, 0, 0.23) 0px 3px 6px"
            : "none",
      }}
      onClick={() => {
        return setShipmentData(item), setSelected(index);
      }}
    >
      <Row align="middle" style={{ width: "100%", padding: "0px" }}>
        <Col
          span={14}
          style={{ fontSize: "14px", fontWeight: "500", fontFamily: "Roboto" }}
        >
          {item.shipmentHeader.hblNumber}
        </Col>
        <Col span={7} style={{ textAlign: "right" }}></Col>
      </Row>
      <Row style={{ marginTop: "5px" }}>
        <Col
          className="d-flex align-items-center"
          span={24}
          style={{ fontSize: "14px" }}
        >
          <p className="m-0" style={{ maxWidth: "100px", display: "flex" }}>
            <CountryFlag
              countryCode={item.shipmentHeader.originCountryCode}
              styleData={{
                marginRight: "8px",
                marginTop: "4px",
                width: "unset",
                height: "11px",
                boxShadow: "1px 1px 3px 1px black",
              }}
            />
            <TruncateText length={9} text={item.shipmentHeader.origin} />
          </p>

          <FaArrowRightLong color="grey" style={{ marginInline: "1vw" }} />

          <p
            className="m-0"
            style={{
              marginLeft: "25px",
              width: "120px",
              marginBottom: "10px",
              display: "flex",
            }}
          >
            <CountryFlag
              countryCode={item.shipmentHeader.destinationCountryCode}
              styleData={{
                marginRight: "8px",
                width: "unset",
                height: "11px",
                boxShadow: "1px 1px 3px 1px black",
                marginTop: "4px",
              }}
            />
            <TruncateText length={9} text={item.shipmentHeader.destination} />
          </p>
        </Col>
      </Row>
    </Card>
  );
};
export default ShipmentNavCard;
