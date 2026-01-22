import React, { useState } from "react";
import { HiArrowDownTray } from "react-icons/hi2";
import CustomCheckBox from "./Track/CustomCheckBox";
import moment from "moment";
import { httpInstance, isAgent } from "../../Configs/App.config";
import { useDispatch, useSelector } from "react-redux";
import { MdDelete } from "react-icons/md";
import ConfirmationPopup from "../Toast/ConfirmationPopup";
import { agentDocumentDeleteRequest } from "../../Redux/Actions/BookingAction";

const ShipmentDocuments = ({ documents = [] }) => {
  //This is for Checkbox logic
  const [selectedDocuments, setSelectedDocuments] = useState(documents);
  const { loginUserData } = useSelector((state) => state.Login);

  const handleAllCheckBoxes = (e) => {
    if (e.target.checked) {
      setSelectedDocuments((prev) =>
        prev.map((item) => ({ ...item, status: true }))
      );
    } else {
      setSelectedDocuments((prev) =>
        prev.map((item) => ({ ...item, status: false }))
      );
    }
  };
  const checkDocument = (selectedStatus, selectedItem) => {
    setSelectedDocuments((prev) =>
      prev.map((item) => ({
        ...item,
        status: selectedItem.id === item.id ? selectedStatus : item.status,
      }))
    );
  };

  const handleAllDownload = () => {
    selectedDocuments.forEach((item) => {
      downloadAttachment(item);
    });
  };

  const downloadAttachment = async (item) => {
    try {
      const response = await httpInstance.get(`bookings/download/${item.id}`, {
        responseType: "blob",
      });

      const url = window.URL.createObjectURL(response.data);
      const a = document.createElement("a");
      a.href = url;

      // Optional: set a filename
      a.download = item.documentName; // add .pdf, .csv etc if needed
      document.body.appendChild(a);
      a.click();
      a.remove();

      // Clean up
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.log(error);
    }
  };
  const allCheckedstatus =
    selectedDocuments.length && !selectedDocuments.some((item) => !item.status);

  const [openPopUp, setOpenPopup] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState();
  const dispatch = useDispatch();
  const { selectedBookingdata } = useSelector((state) => state.ViewBooking);
  const deleteDoc = () => {
    dispatch(
      agentDocumentDeleteRequest({
        selectedBookingdata,
        docId: selectedDocument?.id,
      })
    );
    setSelectedDocument(null);
    setOpenPopup(false);
  };
  return (
    <div className="shipment_documents container-fluid">
      <ConfirmationPopup
        open={openPopUp}
        close={() => {
          setOpenPopup(false);
          setSelectedDocument(null);
        }}
        onConfirm={deleteDoc}
        label={`Are you sure want to delete the Attachement ${selectedDocument?.documentName}`}
      />
      <div className="table-responsive">
        <table className="table">
          <thead>
            <tr>
              <th>
                <div className="checkbox d-inline">
                  <CustomCheckBox
                    value={allCheckedstatus}
                    checked={allCheckedstatus}
                    onChange={handleAllCheckBoxes}
                  />
                </div>
                <span style={{ marginLeft: "29px" }}>Document/Type</span>
              </th>
              <th>ID/Reference Number</th>
              <th>Last Update</th>
              <th>Updated User</th>
              <th>
                Action
                {selectedDocuments.some((item) => item.status) ? (
                  <button
                    style={{
                      border: "none",
                    }}
                    onClick={handleAllDownload}
                  >
                    <span className=" px-1 py-1">
                      <HiArrowDownTray size={16} />
                    </span>
                  </button>
                ) : null}
              </th>
            </tr>
          </thead>
          <tbody>
            {selectedDocuments.length ? (
              selectedDocuments.map((item, index) => {
                return (
                  <tr key={index + 1}>
                    <td>
                      <div className="d-flex justify-content-start align-items-center">
                        <div
                          className="checkbox"
                          style={{ marginRight: "5px" }}
                        >
                          <CustomCheckBox
                            checked={item.status}
                            defaultChecked={item.status}
                            value={item.status}
                            onChange={(e) =>
                              checkDocument(e.target.checked, item)
                            }
                          />
                        </div>
                        <div>
                          <span>{item.documentType}</span>
                          <p className=" m-0" style={{ opacity: "0.5" }}>
                            {item.documentName}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td>{item.referenceNumber}</td>
                    <td>
                      {moment(item.lastUpdated).format("DD-MMM-YYYY hh:mmA")}
                    </td>
                    <td>
                      {item.updatedUser.includes("Webtool")
                        ? "Webtool"
                        : item.updatedUser}
                    </td>
                    <td>
                      <button
                        style={{
                          opacity: selectedDocuments.some((item) => item.status)
                            ? ".5"
                            : "1",
                          border: "none",
                        }}
                        onClick={() => downloadAttachment(item)}
                      >
                        <span className="px-1 py-1">
                          <HiArrowDownTray size={16} />
                        </span>
                      </button>
                      {isAgent(loginUserData) ? (
                        <button
                          style={{
                            marginInline: 10,
                            opacity: selectedDocuments.some(
                              (item) => item.status
                            )
                              ? ".5"
                              : "1",
                            border: "none",
                          }}
                          disabled={!item.updatedUser.includes("Webtool")}
                          onClick={() => {
                            setSelectedDocument(item);
                            setOpenPopup(true);
                          }}
                        >
                          <span className="px-1 py-1 ">
                            <MdDelete
                              style={{ cursor: "pointer" }}
                              size={20}
                              color={
                                item.updatedUser.includes("Webtool")
                                  ? "red"
                                  : "grey"
                              }
                            />
                          </span>
                        </button>
                      ) : null}
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="4" className="text-center">
                  No document to display
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default React.memo(ShipmentDocuments);
