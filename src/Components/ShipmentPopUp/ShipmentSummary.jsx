import React, { useEffect, useState } from "react";
import TextArea from "antd/es/input/TextArea";
import moment from "moment/moment";
import "./ShipmentSummary.css";
import TruncateText from "../TruncateText/TruncateText";

const ShipmentSummary = ({ shipmentSummary }) => {
  // const ViewBooking = shipmentSummary;
  // const conatinerno =
  //   bookingData?.viewBookingData?.customercode[0]?.container_no;
  // const conatiner_array = "Sasa,asasa"?.split(",");

  // const getOptions = (array, key) => {
  //   if (!Array.isArray(array) || !array?.length) {
  //     return [];
  //   }
  //   return Array.from(new Set(array.map((data) => data[key]))).map(
  //     (value, index) => ({
  //       key: index + 1,
  //       value,
  //     })
  //   );
  // };

  // console.log(getOptions(conatiner_array, "conatiner"));
  // const newContainerArray =
  //   conatiner_array?.map((value, index) => {
  //     return { key: index + 1, container: value };
  //   }) || [];

  // console.log(newContainerArray);

  // const MinContainer = newContainerArray?.filter((item) => item.key <= 4);
  // console.log(MinContainer);
  // const MoreContainer = newContainerArray?.filter((item) => item.key > 4);
  // console.log(MoreContainer);

  // //container_details_modal
  // const [openContmodal, setOpenContmodal] = useState(false);
  // const handleContOpen = () => {
  //   setOpenContmodal(true);
  // };
  // const handleContClose = () => {
  //   setOpenContmodal(false);
  // };

  //This is for decrease count logic of text area
  const [textCount, setTextCount] = useState(1000);
  const [textInput, setTextInput] = useState("");
  useEffect(() => {
    const length = Math.abs(textInput?.length - 1000);
    setTextCount(length);
  }, [textInput]);

  return (
    <div className="container-fluid  m-0 booking_summary">
      {/* {ViewBooking?.map((item) => { */}
      {/* return ( */}
      <div className="row mx-0">
        <div className="col-6 mb-1">
          <div className="card h-100">
            <div className="card-header">
              <p className="Header">Cargo Details</p>
            </div>
            <div className="card-body">
              <div className="row  mx-0">
                 <div className="col">
                  <p className="row_head">Package Type</p>

                  <p className="row_head2">
                    <TruncateText
                      text={shipmentSummary["packageType"]}
                      length={12}
                    />
                  </p>
                </div>
                 <div className="col">
                  <p className="row_head">No of Units</p>
                  <p className="row_head2">
                    <TruncateText
                      text={shipmentSummary["noOfUnits"]}
                      length={12}
                    />
                  </p>
                </div>
                <div className="col">
                  <p className="row_head">Total Weight</p>

                  <p className="row_head2">
                    <TruncateText
                      text={shipmentSummary["totalWeight"]}
                      length={12}
                      unit={"KG"}
                    />
                  </p>
                </div>
                
                
               
              </div>
              <div className="row  mx-0">
               <div className="col">
                  <p className="row_head">Total Volume </p>

                  <p className="row_head2">
                    <TruncateText
                      text={shipmentSummary["totalVolume"]}
                      length={12}
                      unit={"CBM"}
                    />
                   
                  </p>
                </div>
                <div className="col"></div>
                <div className="col">
                  {/* <p className="row_head">Stackable Cargo</p>
                      <p className="row_head2">Yes</p> */}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 mb-1">
          <div className="card h-100">
            <div className="card-header">
              <p className="Header">Shipment Details</p>
            </div>
            <div className="card-body">
              <div className="row  mx-0">
                <div className="col">
                  <p className="row_head">Cargo Type</p>

                  <p className="row_head2">
                    <TruncateText
                      text={shipmentSummary["cargoType"]}
                      length={15}
                    />
                  </p>
                </div>
                <div className="col">
                  <p className="row_head">Cargo Ready Date</p>

                  <p className="row_head2">
                    <TruncateText
                      text={
                        shipmentSummary["cargoReadyDate"]
                          ? moment(shipmentSummary["cargoReadyDate"]).format(
                              "DD-MMM-YYYY"
                            )
                          : "--"
                      }
                      length={15}
                    />
                  </p>

                  {/* <p className="row_head">Commodity Name</p>
                      {ViewBooking?.map((item) => {
                        return (
                          <p className="row_head2">
                            {item?.commodity_name?.length <= 15 ? (
                              item?.commodity_name
                            ) : (
                              <Tooltip placement="topLeft" zIndex={9999} title={item?.commodity_name}>
                                <span role="button">
                                  {item?.commodity_name?.slice(0, 16)
                                    ?.trim()
                                    ?.split("")
                                    ?.join("") + "..."}
                                </span>
                              </Tooltip>
                            )}
                          </p>)
                        })} */}
                  {/*                  
                  {
                    ViewBooking?.map((item)=>{
                      return   <p className='row_head2'>{item.commodity_name.length<=15?item.commodity_name:
                        <Tooltip placement="topLeft" title={item.commodity_name} >
                          <span role='button'>
                            {item.commodity_name.slice(0, 16).trim().split("").join("") + "..."}
                          </span>
                        </Tooltip>}</p>

                    }) 
                  } */}
                </div>
                <div className="col">
                  <p className="row_head">HS Code</p>

                  <p className="row_head2">
                    <TruncateText
                      text={shipmentSummary["hsCode"]}
                      length={12}
                    />
                  </p>
                </div>
              </div>
              <div className="row  mx-0">
                <div className="col">
                  <p className="row_head">No of Containers</p>

                  <p className="row_head2">
                    <TruncateText
                      text={shipmentSummary["noOfContainers"]}
                      length={40}
                    />
                  </p>
                </div>
                <div className="col">
                  <p className="row_head">Container Number</p>

                  <p className="row_head2">
                    <TruncateText
                      text={shipmentSummary["containerNumber"]}
                      length={40}
                    />
                  </p>
                </div>
                <div className="col"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-3  mx-0 Parties_row">
        <div className="col-6 mb-1">
          <div className="card h-100">
            <div className="card-header">
              <p className="Header">Parties</p>
            </div>
            <div className="card-body card_body">
              <div className="d-flex">
                <p className="parties_head">Shipper</p>
                <p className="parties_enterprise">
                  <TruncateText text={shipmentSummary["shipper"]} length={56} />
                </p>
              </div>
              <div className="d-flex">
                <p className="parties_head">Consignee</p>
                <p className="parties_enterprise">
                  <TruncateText
                    text={shipmentSummary["consignee"]}
                    length={56}
                  />
                </p>
              </div>
              <div className="d-flex">
                <p className="parties_head">Origin Agent</p>
                <p className="parties_enterprise">
                  <TruncateText
                    text={shipmentSummary["originAgentName"]}
                    length={56}
                  />
                </p>
              </div>
              <div className="d-flex">
                <p className="parties_head">Dest. Agent</p>
                <p className="parties_enterprise">
                  <TruncateText
                    text={shipmentSummary["destinationAgentName"]}
                    length={56}
                  />
                </p>
              </div>
              <div className="d-flex">
                <p className="parties_head">Notify</p>
                <p className="parties_enterprise">
                  <TruncateText text={shipmentSummary["notify"]} length={56} />
                </p>
              </div>
              <div className="d-flex">
                <p className="parties_head">Billing</p>
                <p className="parties_enterprise">
                  <TruncateText text={shipmentSummary["billing"]} length={56} />
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-6 mb-1">
          <div className="card h-100">
            <div className="card-header">
              <p className="Header">Value Added Services</p>
            </div>
            <div className="card-body">
              <div className="row  mx-0">
                <div className="col">
                  <p className="row_head">Import Clearance</p>
                  <p className="row_head2">
                    {shipmentSummary["importClearance"]
                      ? shipmentSummary["importClearance"]
                      : "No"}
                  </p>
                </div>
                <div className="col">
                  <p className="row_head">Cargo Pickup</p>
                  <p className="row_head2">{shipmentSummary["cargoPickup"]}</p>
                </div>
                <div className="col">
                  <p className="row_head">Cargo Insurance</p>
                  <p className="row_head2">
                    {shipmentSummary["cargoInsurance"]
                      ? shipmentSummary["cargoInsurance"]
                      : "No"}
                  </p>
                </div>
              </div>
              <div className="row  mx-0">
                <div className="col">
                  <p className="row_head">Export Clearance</p>
                  <p className="row_head2">
                    {shipmentSummary["isExportClearance"]
                      ? shipmentSummary["isExportClearance"]
                      : "No"}
                  </p>
                </div>
                <div className="col">
                  <p className="row_head">Door Delivery</p>
                  <p className="row_head2">{shipmentSummary["doorDelivery"]}</p>
                </div>
                <div className="col">
                  {/* <p className="row_head">Door Delivery</p>
                      <p className="row_head2">
                        {
                          item?.door_delivery ? (
                            item?.door_delivery
                           ):"No"
                        }
                      </p> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mt-3 mx-0">
        <div className="col">
          <div className="card h-100">
            <div className="card-header">
              <p className="Header">Commodity Name</p>
            </div>
            <div className="card-body" style={{ height: "160px" }}>
              <p className="row_head2">
                {shipmentSummary["commodityDescription"]}
              </p>

              {/* {newContainerArray?.length <= 4 ? (
                <>
                  {newContainerArray?.map((item, i) => {
                    return (
                      <p key={i} className="container_para">
                        {item.container}
                      </p>
                    );
                  })}
                </>
              ) : (
                <>
                  {MinContainer?.map((item, i) => (
                    <p key={i} className="container_extrapara">
                      {item.container}
                    </p>
                  ))}
                  <span
                    role="button"
                    style={{ color: "#00c4ff" }}
                    className="container_extrapara"
                    onClick={() => handleContOpen()}
                  >
                    Show more...
                  </span>
                </>
              )} */}
            </div>
          </div>
        </div>
      </div>
      <div className="row mt-3 mx-0">
        <div className="col">
          <div className="card h-100">
            <div className="card-header">
              <p className="Header">Special Requirements</p>
            </div>
            <div className="card-body">
              {/* {  
                  <p className='container_para'>{requirementDescription}</p>
              } */}

              <div
                className="requirement_section"
                style={{ padding: "0px 13px" }}
              >
                <div className="textarea_description d-flex justify-content-end">
                  {/* <p
                    className=""
                    style={{
                      fontWeight: "500",
                      fontSize: "13px",
                      lineHeight: "19px",
                      letterSpacing: "1%",
                      color: "#67788E",
                      marginBottom: "5px",
                    }}
                  >
                    Tell us more about your requirements
                  </p> */}
                  <p
                    className="m-0"
                    style={{
                      fontWeight: "500",
                      fontSize: "13px",
                      lineHeight: "19px",
                      letterSpacing: "1%",
                      color: "#67788E",
                    }}
                  >
                    {textCount}/1000
                  </p>
                </div>
                <TextArea
                  rows={4}
                  maxLength={1000}
                  readOnly
                  value={shipmentSummary["splRequirements"]}
                  onChange={(e) => setTextInput(e.target.value)}
                  style={{ pointerEvents: "none" }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <Modal isOpen={openContmodal} width={"703px"}>
        <ContainerDetailsModal
          children={MoreContainer}
          handleContClose={handleContClose}
        />
      </Modal> */}
    </div>
  );
};

export default React.memo(ShipmentSummary);
