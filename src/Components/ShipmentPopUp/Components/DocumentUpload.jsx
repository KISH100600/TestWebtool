import React, { useRef, useState } from "react";
import {
  styled,
  Dialog,
  DialogContent,
  Grid,
  Typography,
  Button,
  Tooltip,
  IconButton,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Autocomplete,
  TextField,
} from "@mui/material";
import { useSelector } from "react-redux";
import { VscClose } from "react-icons/vsc";
import { MdDelete, MdEdit, MdDone } from "react-icons/md";
import { GiCancel } from "react-icons/gi";
import TextInput from "../../Input/TextInput";
import ProgressButton from "../../Button/ProgressButton";
import { FileUpload } from "../../../assets";
import { IoIosCloseCircleOutline } from "react-icons/io";
import { ErrorToastAlert } from "../../Toast/Toast";

const Dialogs = styled(Dialog)({
  "& .MuiDialog-paper": {
    overflowY: "unset",
    width: "80%",
    height: "65vh",
  },
});

const DocumentUpload = ({ open = false, close, onSave }) => {
  const { documentTypes } = useSelector((state) => state.Booking);
  const { themeDetails } = useSelector((state) => state.Theme);

  const [documentsArray, setDocumentsArray] = useState([]);
  const [activeIndex, setActiveIndex] = useState(null);
  const [documentData, setDocumentData] = useState({
    docType: null,
    docData: null,
    docRefNo: "",
    docName: "",
  });

  const inputRef = useRef();

  const handleChange = (name, value) => {
    setDocumentData((prev) => ({ ...prev, [name]: value }));
  };
  const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64String = reader.result.split(",")[1]; // ✅ clean base64 only
        resolve(base64String);
      };
      reader.onerror = (error) => reject(error);
    });
  };
  const fileUpload = async (e) => {
    if (e.target.files && e.target.files[0]) {
      const fileStr = await fileToBase64(e.target.files[0]);
      if (fileStr) {
        handleChange("docData", fileStr);
        handleChange("docName", e.target.files[0].name);
      } else {
        ErrorToastAlert("File Doesn't have any content!");
      }
      inputRef.current.value = null;
    }
  };

  const deleteDoc = (index) => {
    setDocumentsArray((prev) => prev.filter((_, i) => i !== index));
  };

  const saveDoc = () => {
    if (!isValid()) return;
    if (activeIndex !== null) {
      const updated = [...documentsArray];
      updated[activeIndex] = documentData;
      setDocumentsArray(updated);
      setActiveIndex(null);
    } else {
      setDocumentsArray((prev) => [...prev, documentData]);
    }
    resetForm();
  };

  const editDoc = (index) => {
    setActiveIndex(index);
    setDocumentData(documentsArray[index]);
  };

  const cancelEdit = () => {
    resetForm();
    setActiveIndex(null);
  };

  const resetForm = () => {
    setDocumentData({
      docType: null,
      docData: null,
      docName: null,
      docRefNo: "",
    });
  };

  const isValid = () =>
    documentData.docType && documentData.docRefNo && documentData.docData;

  return (
    <Dialogs
      open={open}
      onClose={() => close(false)}
      aria-labelledby="responsive-dialog-title"
      maxWidth={"xl"}
    >
      <DialogContent
        style={{
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
        }}
      >
        <VscClose
          size={22}
          color="black"
          onClick={() => close(false)}
          style={{
            position: "absolute",
            top: "0px",
            right: "10px",
            cursor: "pointer",
          }}
        />

        <Grid
          sx={{
            display: "flex",
            flexDirection: "column",
            // justifyContent: "space-around" ,
            alignItems: "center",
            height: "58vh",
            width: "100%",
            position: "relative",
          }}
        >
          <Typography variant="h6" sx={{ mb: 2 }}>
            Upload Document
          </Typography>

          <Table
            sx={{
              border: "1px solid #ddd",
              borderRadius: 2,
              overflow: "hidden",
              width: "100%",
            }}
          >
            <TableHead sx={{ backgroundColor: "#f5f5f5" }}>
              <TableRow>
                <TableCell
                  size={"medium"}
                  align="center"
                  sx={{ fontWeight: "bold" }}
                >
                  Document Type
                </TableCell>
                <TableCell
                  size={"medium"}
                  align="center"
                  sx={{ fontWeight: "bold" }}
                >
                  Reference Number
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: "bold" }}>
                  File
                </TableCell>
                <TableCell align="center" sx={{ fontWeight: "bold" }}>
                  Actions
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {documentsArray.map((item, index) => (
                <TableRow key={index}>
                  {activeIndex === index ? (
                    <>
                      <TableCell sx={{ width: "28vw" }} align="center">
                        <Autocomplete
                          id="document-type-autocomplete"
                          options={documentTypes || []}
                          getOptionLabel={(option) =>
                            `${option.typeName} (${option.typeCode})`
                          }
                          value={documentData.docType}
                          onChange={(event, newValue) =>
                            handleChange("docType", newValue)
                          }
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              variant="outlined"
                              placeholder="Search Document Type"
                            />
                          )}
                        />
                      </TableCell>

                      <TableCell sx={{ width: "25vw" }} align="center">
                        <TextInput
                          label={"Reference Number"}
                          value={documentData.docRefNo}
                          setValue={(val) => handleChange("docRefNo", val)}
                        />
                      </TableCell>

                      <TableCell align="center">
                        <input
                          type="file"
                          ref={inputRef}
                          style={{ display: "none" }}
                          onChange={fileUpload}
                        />
                        {documentData.docData ? (
                          <Typography variant="body2">
                            {documentData.docName} &nbsp;&nbsp;
                            <MdEdit
                              style={{ cursor: "pointer" }}
                              size={20}
                              onClick={() => inputRef.current.click()}
                              color={themeDetails.buttonColor}
                            />
                          </Typography>
                        ) : (
                          <img
                            style={{
                              width: "6vh",
                              height: "6vh",
                              cursor: "pointer",
                            }}
                            alt="File Upload"
                            src={FileUpload}
                            onClick={() => inputRef.current.click()}
                          />
                        )}
                      </TableCell>

                      <TableCell align="center">
                        <Tooltip title="Save">
                          <IconButton
                            size="small"
                            disabled={!isValid()}
                            onClick={saveDoc}
                          >
                            <MdDone
                              size={20}
                              color={themeDetails.buttonColor}
                            />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Cancel">
                          <IconButton size="small" onClick={cancelEdit}>
                            <GiCancel size={20} color="red" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </>
                  ) : (
                    <>
                      <TableCell align="center">
                        {item.docType?.typeName}
                      </TableCell>
                      <TableCell align="center">{item.docRefNo}</TableCell>
                      <TableCell align="center">{item.docName}</TableCell>
                      <TableCell align="center">
                        <MdEdit
                          style={{ cursor: "pointer" }}
                          size={20}
                          onClick={() => editDoc(index)}
                          color={themeDetails.buttonColor}
                        />
                        <MdDelete
                          style={{
                            cursor: "pointer",
                            marginLeft: "10px",
                          }}
                          size={20}
                          color="red"
                          onClick={() => deleteDoc(index)}
                        />
                      </TableCell>
                    </>
                  )}
                </TableRow>
              ))}

              {/* New Row */}
              {activeIndex === null && (
                <TableRow>
                  <TableCell sx={{ width: "28vw" }} align="center">
                    <Autocomplete
                      id="document-type-autocomplete"
                      options={documentTypes || []}
                      getOptionLabel={(option) =>
                        `${option.typeName} (${option.typeCode})`
                      }
                      value={documentData.docType}
                      onChange={(event, newValue) =>
                        handleChange("docType", newValue)
                      }
                      renderInput={(params) => (
                        <TextField
                          {...params}
                          variant="outlined"
                          placeholder="Search Document Type"
                          // size="small"
                        />
                      )}
                    />
                  </TableCell>

                  <TableCell sx={{ width: "25vw" }} align="center">
                    <TextInput
                      label={"Reference Number"}
                      value={documentData.docRefNo}
                      setValue={(val) => handleChange("docRefNo", val)}
                    />
                  </TableCell>

                  <TableCell align="center">
                    <input
                      type="file"
                      ref={inputRef}
                      style={{ display: "none" }}
                      onChange={fileUpload}
                    />
                    {documentData.docData ? (
                      <Typography variant="body2">
                        {documentData.docName} &nbsp;&nbsp;
                        <MdEdit
                          style={{ cursor: "pointer" }}
                          size={20}
                          onClick={() => inputRef.current.click()}
                          color={themeDetails.buttonColor}
                        />
                      </Typography>
                    ) : (
                      <img
                        style={{
                          width: "6vh",
                          height: "6vh",
                          cursor: "pointer",
                        }}
                        alt="File Upload"
                        src={FileUpload}
                        onClick={() => inputRef.current.click()}
                      />
                    )}
                  </TableCell>

                  <TableCell align="center">
                    <Tooltip title="Add Document">
                      <IconButton
                        size="small"
                        disabled={!isValid()}
                        onClick={saveDoc}
                      >
                        <MdDone size={20} color={themeDetails.buttonColor} />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={() =>
                          setDocumentData({
                            docType: null,
                            docData: null,
                            docName: null,
                            docRefNo: "",
                          })
                        }
                      >
                        <IoIosCloseCircleOutline size={20} color={"red"} />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Grid>
        <Grid
          container
          sx={{
            display: "flex",
            justifyContent: "flex-end",
            mt: 3,
            width: "100%",
            bottom: 1,
          }}
        >
          <Grid item sx={{ mr: 2 }}>
            <Button variant="outlined" onClick={close}>
              Cancel
            </Button>
          </Grid>
          <Grid item>
            <ProgressButton
              disabled={!documentsArray.length}
              onClick={() => onSave(documentsArray)}
              label={"Update"}
              color={"#ffffff"}
            />
          </Grid>
        </Grid>
      </DialogContent>
    </Dialogs>
  );
};

export default DocumentUpload;
