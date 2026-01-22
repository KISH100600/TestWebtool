import { useState, useEffect } from "react";
import QuotationTabs from "../Quotations/QuotaionTable/QuotationTabs";
import "./Quotations.css";
import ShipmentCard from "../../Components/ShipmentBooking/ShipmentCard";
import FindNewRate from "../Quotations/QuotaionTable/QModal/FindNewRate/FindNewRate";
import { useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  setDestinationPort,
  setOriginPort,
  setShowQuote,
} from "../../Redux/Actions/GlobalActions";

const Quotation = () => {
  const { originPort, destPort, showQuote } = useSelector(
    (state) => state.Global
  );
  const dispatch = useDispatch();
  const { state } = useLocation();
  const UpcomingSailingsData = state?.data;
  const QuotationsData = state?.rowData;
  const [selectedCurrency, setSelectedCurrency] = useState("USD");
  const [checkedItems, setCheckedItems] = useState({
    originCharges: false,
    exportClearance: false,
    cargoPickup: false,
    internationalFreight: true,
    DestinationCharges: false,
    ImportClearance: false,
    CargoDelivery: false,
    CargoInsurance: false,
    StackableCargo: true,
    NonHarzardousCargo: true,
  });
  const [exim, setexim] = useState("I");
  const [highlightShipmentCard, setHighlightShipmentCard] = useState(false);
  const [selectedValue, setSelectedValue] = useState("");
  const [selectedDeliveryValue, setSelectedDeliveryValue] = useState("");
  const [insuranceValue, setInsuranceValue] = useState("");
  const [selectedCode, setSelectedCode] = useState(null);
  const [selectedCode1, setSelectedCode1] = useState(null);

  const [toscheck, settoscheck] = useState(false);
  const [selectedDataToPatch, setSelectedDataToPatch] = useState();
  const [origin, setorigin] = useState(originPort?.port_name);
  // const [showReselt, setShowReselt] = useState(false);
  const [dest, setdes] = useState(destPort?.port_name);

  const handleBackgroundClose = (e) => {
    setHighlightShipmentCard(false);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [highlightShipmentCard]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setHighlightShipmentCard(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div
      style={{
        width: "100%",
      }}
    >
      {/* <div className="destinationOriginContainer">
        <div
          onClick={(e) => handleBackgroundClose(e)}
          style={{
            position: "sticky",
            top: 0,
            zIndex: 25,
            width: "98%",
            background: "white",
            borderRadius: "10px",
            marginTop: "1vh",
            // padding: "5px",
            // display: "flex",
            // justifyContent: "space-between",
          }}
        >
          <ShipmentCard
            selectedCurrency={selectedCurrency}
            setHighlightShipmentCard={setHighlightShipmentCard}
            checkedItems={checkedItems}
            setCheckedItems={setCheckedItems}
            exim={exim}
            setexim={setexim}
            selectedValue={selectedValue}
            selectedDeliveryValue={selectedDeliveryValue}
            insuranceValue={insuranceValue}
            setSelectedValue={setSelectedValue}
            selectedCode={selectedCode}
            setSelectedCode={setSelectedCode}
            selectedCode1={selectedCode1}
            setSelectedCode1={setSelectedCode1}
            originPort={originPort}
            setOriginPort={setOriginPort}
            destPort={destPort}
            setDestPort={setDestinationPort}
            toscheck={toscheck}
            settoscheck={settoscheck}
            setSelectedDeliveryValue={setSelectedDeliveryValue}
            selectedDataToPatch={selectedDataToPatch}
            setorigin={setorigin}
            setdes={setdes}
            UpcomingSailingsData={UpcomingSailingsData}
            QuotationsData={QuotationsData}
          />
        </div>
      </div> */}

      <div
        style={{
          Width: "100%",
          backgroundColor: "#f3f5f7",
          marginTop: "5px",
        }}
      >
        <div style={{ maxWidth: "97%" }} className="mx-auto">
          {showQuote ? (
            <FindNewRate
              selectedCurrency={selectedCurrency}
              setSelectedCurrency={setSelectedCurrency}
              checkedItems={checkedItems}
              setCheckedItems={setCheckedItems}
              setShowReselt={(val) => dispatch(setShowQuote(val))}
              exim={exim}
              selectedValue={selectedValue}
              setSelectedValue={setSelectedValue}
              selectedDeliveryValue={selectedDeliveryValue}
              setSelectedDeliveryValue={setSelectedDeliveryValue}
              insuranceValue={insuranceValue}
              setInsuranceValue={setInsuranceValue}
              selectedCode={selectedCode}
              setSelectedCode={setSelectedCode}
              selectedCode1={selectedCode1}
              setSelectedCode1={setSelectedCode1}
              originPort={originPort}
              destPort={destPort}
              settoscheck={settoscheck}
              toscheck={toscheck}
              origin={origin}
              dest={dest}
            />
          ) : (
            <div className={`${highlightShipmentCard ? "marginTop" : ""}`}>
              <QuotationTabs
                setHighlightShipmentCard={setHighlightShipmentCard}
                selectedDataToPatch={selectedDataToPatch}
                setSelectedDataToPatch={setSelectedDataToPatch}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Quotation;
