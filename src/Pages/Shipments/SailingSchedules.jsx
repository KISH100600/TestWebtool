import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Box,
  Button,
  FormControl,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { Row } from "antd";
import { useEffect, useState } from "react";
import { GoArrowSwitch } from "react-icons/go";
import { SlLocationPin, SlAnchor } from "react-icons/sl";
import { LoadingAnimation } from "../../Providers/Loading/LoadingComponent";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import CountryFlag from "../../Components/Core-Components/CountryFlag";
import "./Shipments.css";
import LeftLine from "../../assets/leftLine.png";
import RightLine from "../../assets/rightLine.png";
import { useDispatch, useSelector } from "react-redux";
import {
  getDestinationPortRequest,
  getOriginPortRequest,
  sailingRequest,
} from "../../Redux/Actions/SailingAction";
import moment from "moment/moment";

const SailingSchedules = ({ fullSize }) => {
  const services = ["FCL", "LCL", "AIR"];
  const [selectedService, setSelectedService] = useState("FCL");
  const { themeDetails } = useSelector((state) => state.Theme);

  const {
    loading,
    sailingScheduleList,
    originPortList,
    destinationPortList,
    portLoading,
  } = useSelector((state) => state.SailingSchedule);
  const [selectedOriginPort, setSelectedOriginPort] = useState();
  const [searchedOriginPort, setSearchedOriginPort] = useState("");
  const [selectedDestinationPort, setSelectedDestinationPort] = useState();
  const [searchedDestinationPort, setSearchedDestinationPort] = useState("");
  const [expandedIndex, setExpandedIndex] = useState(0);
  const [showMore, setShowMore] = useState(false);
  const handleAccordionToggle = (index) => {
    setExpandedIndex((prev) => (prev == index ? 0 : index));
  };

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(
      sailingRequest({ origin: "", destination: "", service: selectedService })
    );
  }, []);
  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchedOriginPort && !selectedOriginPort)
        dispatch(getOriginPortRequest(searchedOriginPort));
    }, 1000); // 500ms debounce

    return () => {
      clearTimeout(handler); // Clear previous timeout on cleanup
    };
  }, [searchedOriginPort]);

  useEffect(() => {
    const handler = setTimeout(() => {
      if (searchedDestinationPort && !selectedDestinationPort)
        dispatch(getDestinationPortRequest(searchedDestinationPort));
    }, 1000); // 500ms debounce

    return () => {
      clearTimeout(handler); // Clear previous timeout on cleanup
    };
  }, [searchedDestinationPort]);

  const handlePortChange = (service, origin, dest) => {
    dispatch(
      sailingRequest({
        origin: origin || "",
        destination: dest || "",
        service: service,
      })
    );
  };
  const togglePorts = () => {
    const origin = selectedOriginPort;
    const destination = selectedDestinationPort;
    setSelectedDestinationPort(origin);
    setSelectedOriginPort(destination);
    setSearchedDestinationPort(origin.portName);
    setSearchedOriginPort(destination.portName);
    // document.getElementById("origin-port-select").value = destination.portName;
    // document.getElementById("destination-port-select").value = origin.portName;
    handlePortChange(selectedService, destination.portCode, origin.portCode);
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
      <div
        style={{
          width: "100%",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <Row
            className="mt-3 border"
            style={{ borderRadius: "8px", width: "100%", overflow: "hidden" }}
          >
            <Grid
              container
              sx={{
                width: "100%",
                p: 2,
                display: "flex",
                alignItems: "center",
                backgroundColor: "rgb(248, 250, 252)",
                borderBottom: "1px solid #e7e8e9ff",
              }}
            >
              <Grid size={2}>
                <Typography
                  className=" "
                  style={{
                    fontSize: "15px",
                    fontWeight: "500",
                    color: "#181E25",
                  }}
                >
                  Upcoming Sailings
                </Typography>
              </Grid>
              <Grid size={9}>
                <Grid container>
                  <Grid size={5}>
                    <div
                      className="d-flex my-2 rounded-1 focusSearch"
                      style={{
                        border: "1px solid #E7EAF0",
                        padding: "6px 10px",
                        justifyContent: "space-between",
                        background: "white",
                        position: "relative",
                        width: "100%",
                      }}
                    >
                      <SlLocationPin size={24} />
                      <Typography
                        sx={{
                          fontWeight: "500",
                          fontSize: "13px",
                          color: "#495A6E",
                          padding: "3px",
                        }}
                      >
                        Origin:
                      </Typography>

                      <Autocomplete
                        freeSolo
                        id="origin-port-select"
                        sx={{
                          width: "100%",
                          py: 0,
                          "& .MuiOutlinedInput-root": {
                            border: "none",
                            padding: 0,
                          },
                          "& .MuiOutlinedInput-notchedOutline": {
                            border: "none",
                            padding: 0,
                          },
                        }}
                        options={originPortList}
                        size="small"
                        value={selectedOriginPort}
                        inputValue={searchedOriginPort}
                        autoHighlight
                        onInputChange={(event, value) => {
                          // setSelectedOriginPort();
                          setSearchedOriginPort(value);
                        }}
                        onChange={(event, option) => {
                          if (event.key == "Enter") {
                            event.preventDefault();
                            event.stopPropagation();
                            return;
                          }

                          setSelectedOriginPort(option);
                          handlePortChange(
                            selectedService,
                            option ? option.portCode : "",
                            selectedDestinationPort?.portCode
                          );
                        }}
                        noOptionsText={"No Ports Available"}
                        loading={portLoading}
                        loadingText={<LoadingAnimation />}
                        getOptionLabel={(option) => {
                          return typeof option === "string"
                            ? option
                            : `${option.portName}-${option.portCode} (${option.portCountry})`;
                        }}
                        renderOption={(props, option) => {
                          const { key, ...optionProps } = props;
                          return (
                            <Box
                              key={key}
                              component="li"
                              sx={{ "& > img": { mr: 2, flexShrink: 0 } }}
                              {...optionProps}
                            >
                              <CountryFlag
                                countryCode={option.portCountry}
                                className="port-flag input-port-flag"
                              />
                              <div style={{ width: "100%", display: "flex" }}>
                                <div
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "start",
                                    fontSize: 13,
                                    width: "90%",
                                  }}
                                >
                                  <p className="portnamecode ">
                                    {option.portName}-{option.portCode}
                                  </p>
                                  <p className="portCountry">
                                    {option.portCountry}
                                  </p>
                                </div>
                                <SlAnchor size={20} />
                              </div>
                            </Box>
                          );
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Search Port"
                            variant="outlined"
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                border: "none",
                                padding: 0,
                                fontSize: 14,
                              },
                              "& .MuiOutlinedInput-notchedOutline": {
                                border: "none",
                                padding: 0,
                                fontSize: 14,
                              },
                            }}
                            slotProps={{
                              input: {
                                ...params.InputProps,
                              },
                            }}
                          />
                        )}
                      />
                    </div>
                  </Grid>
                  <Grid
                    size={1}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Tooltip>
                      <IconButton onClick={togglePorts}>
                        <GoArrowSwitch size={18} />
                      </IconButton>
                    </Tooltip>
                  </Grid>
                  <Grid size={5}>
                    <div
                      className="d-flex my-2 rounded-1 focusSearch"
                      style={{
                        border: "1px solid #E7EAF0",
                        padding: "6px 10px",
                        justifyContent: "space-between",
                        background: "white",
                        position: "relative",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <SlLocationPin size={24} />
                      <Typography
                        sx={{
                          fontWeight: "500",
                          fontSize: "13px",
                          color: "#495A6E",
                          padding: "3px",
                          marginRight: "10px",
                        }}
                      >
                        Destination:
                      </Typography>
                      <Autocomplete
                        freeSolo
                        id="destination-port-select"
                        sx={{
                          width: "100%",
                          py: 0,
                          "& .MuiOutlinedInput-root": {
                            border: "none",
                            padding: 0,
                          },
                          "& .MuiOutlinedInput-notchedOutline": {
                            border: "none",
                            padding: 0,
                          },
                        }}
                        options={destinationPortList}
                        size="small"
                        value={selectedDestinationPort}
                        inputValue={searchedDestinationPort}
                        autoHighlight
                        onInputChange={(event, value) => {
                          // setSelectedDestinationPort();
                          setSearchedDestinationPort(value);
                        }}
                        onChange={(event, option) => {
                          if (event.key == "Enter") {
                            event.preventDefault();
                            event.stopPropagation();
                            return;
                          }

                          setSelectedOriginPort(option);
                          handlePortChange(
                            selectedService,
                            option ? option.portCode : "",
                            selectedDestinationPort?.portCode
                          );
                        }}
                        noOptionsText={"No Ports Available"}
                        loading={portLoading}
                        loadingText={<LoadingAnimation />}
                        getOptionLabel={(option) => {
                          return typeof option === "string"
                            ? option
                            : `${option.portName}-${option.portCode} (${option.portCountry})`;
                        }}
                        renderOption={(props, option) => {
                          const { key, ...optionProps } = props;
                          return (
                            <Box
                              key={key}
                              component="li"
                              sx={{ "& > img": { mr: 2, flexShrink: 0 } }}
                              {...optionProps}
                            >
                              <CountryFlag
                                countryCode={option.portCountry}
                                className="port-flag input-port-flag"
                              />
                              <div style={{ width: "100%", display: "flex" }}>
                                <div
                                  style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "start",
                                    fontSize: 13,
                                    width: "90%",
                                  }}
                                >
                                  <p className="portnamecode ">
                                    {option.portName}-{option.portCode}
                                  </p>
                                  <p className="portCountry">
                                    {option.portCountry}
                                  </p>
                                </div>
                                <SlAnchor size={20} />
                              </div>
                            </Box>
                          );
                        }}
                        renderInput={(params) => (
                          <TextField
                            {...params}
                            placeholder="Search Port"
                            variant="outlined"
                            sx={{
                              "& .MuiOutlinedInput-root": {
                                border: "none",
                                padding: 0,
                                fontSize: 14,
                              },
                              "& .MuiOutlinedInput-notchedOutline": {
                                border: "none",
                                padding: 0,
                                fontSize: 14,
                              },
                            }}
                            slotProps={{
                              input: {
                                ...params.InputProps,
                              },
                            }}
                          />
                        )}
                      />
                    </div>
                  </Grid>
                </Grid>
              </Grid>
              <Grid size={1}>
                <FormControl fullWidth>
                  <InputLabel id="demo-simple-select-label">Service</InputLabel>
                  <Select
                    defaultValue={selectedService}
                    label={"Service"}
                    inputProps={{ label: "Service" }}
                    value={selectedService}
                    onChange={(val) => {
                      setSelectedService(val.target.value);
                      handlePortChange(
                        val.target.value,
                        selectedOriginPort?.portCode,
                        selectedDestinationPort?.portCode
                      );
                    }}
                    style={{ height: "5vh" }}
                  >
                    {services.map((service) => (
                      <MenuItem
                        key={service}
                        disabled={service == "AIR"}
                        value={service}
                      >
                        {service}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
            <Grid
              container
              sx={{
                width: "100%",
                bgcolor: "white",
                minHeight: fullSize ? "65vh" : "none",
              }}
            >
              <Grid
                className="sailingScheduleContainer"
                size={12}
                sx={{
                  maxHeight: showMore ? "90vh" : "45vh",
                  minHeight: "30vh",
                  overflowY: "auto",
                  position: "relative",
                }}
              >
                {loading ? (
                  <div
                    style={{
                      width: "100%",
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <LoadingAnimation />
                  </div>
                ) : (
                  <>
                    {sailingScheduleList?.length ? (
                      <>
                        {sailingScheduleList.map((data, index) => (
                          <div key={"scheduledData" + index}>
                            <Accordion
                              sx={{
                                padding: "10px",
                                border: "none",
                                borderBottom: "1px solid #F3F5F7",
                                "&:hover": {
                                  backgroundColor: "#F8FAFC",
                                  borderBottom: " 3px solid #F3F5F7",
                                  boxShadow: " 0px 3px 6px 0px #00000040",
                                },
                              }}
                              className="acc-row mx-1"
                              expanded={expandedIndex === index + 1}
                              onChange={() => handleAccordionToggle(index + 1)}
                            >
                              <AccordionSummary
                                expandIcon={<ArrowDropDownIcon />}
                                aria-controls={`panel${index}-content`}
                                id={`panel${index}-header`}
                              >
                                <div className="d-flex w-100">
                                  <div style={{ width: "15%" }}>
                                    <Typography
                                      className="fw-bold"
                                      sx={{
                                        fontSize: "14px",
                                        lineHeight: "22px",
                                      }}
                                    >
                                      {moment(data.departureDate).format(
                                        "DD MMM, YYYY"
                                      )}
                                    </Typography>
                                    <div className="d-flex align-items-center">
                                      <CountryFlag
                                        countryCode={data.originCountryCode}
                                        alt="ind"
                                        width={20}
                                        className="me-1"
                                      />
                                      <Typography
                                        sx={{
                                          opacity: "0.7",
                                          fontSize: "13px",
                                          color: "#495A6E",
                                        }}
                                      >
                                        {data.polName}
                                      </Typography>
                                    </div>
                                  </div>
                                  <div style={{ width: "60%" }}>
                                    <div className="d-flex justify-content-around">
                                      <div className=" d-flex flex-direction-row">
                                        <div>
                                          <img
                                            src={LeftLine}
                                            width="257px"
                                            height="10px"
                                            alt="leftLine"
                                          />
                                        </div>
                                      </div>
                                      <div className=" text-start my-1 px-2">
                                        <Typography
                                          sx={{
                                            opacity: "0.7",
                                            fontSize: "14px",
                                          }}
                                          className="fw-bold "
                                        >
                                          T/T : {data.cutOffToArrival}
                                        </Typography>
                                      </div>
                                      <div>
                                        <img
                                          src={RightLine}
                                          width="257px"
                                          height="10px"
                                          alt="rightLine"
                                        />
                                      </div>
                                    </div>
                                  </div>
                                  <div className=" " style={{ width: "15%" }}>
                                    <Typography
                                      className="fw-bold"
                                      sx={{
                                        fontSize: "14px",
                                        lineHeight: "22px",
                                      }}
                                    >
                                      {moment(data.arrivalDate).format(
                                        "DD MMM, YYYY"
                                      )}
                                    </Typography>
                                    <div className="d-flex align-items-center">
                                      <CountryFlag
                                        countryCode={
                                          data.destinationCountryCode
                                        }
                                        alt="ind"
                                        width={20}
                                        className="me-2"
                                      />
                                      <Typography
                                        sx={{
                                          opacity: "0.7",
                                          fontSize: "13px",
                                          color: "rgba(73, 90, 110, 1)",
                                        }}
                                      >
                                        {data.podName}
                                      </Typography>
                                    </div>
                                  </div>
                                  <Typography
                                    className="book-now justify-content-end align-content-center ms-2 me-0"
                                    style={{
                                      backgroundColor:
                                        themeDetails.primaryBackgroundColor,
                                      padding: "0 8px",
                                      borderRadius: "6px",
                                      color: "white",
                                      border: "none",
                                      height: "30px",
                                      alignSelf: "center",
                                      pointerEvents: "auto",
                                      cursor: "pointer",
                                    }}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      // handleBookNow(e, data);
                                    }}
                                  >
                                    <span style={{ fontSize: "13px" }}>
                                      Book Now
                                    </span>
                                  </Typography>
                                </div>
                              </AccordionSummary>
                              <AccordionDetails sx={{ display: "flex" }}>
                                <div
                                  className="card w-50 m-2 border-2 border-opacity-50"
                                  style={{ background: "#F8FAFC" }}
                                >
                                  <div className="d-flex justify-content-between p-2 border-bottom border-2">
                                    <Typography sx={{ fontSize: "13px" }}>
                                      VESSEL
                                    </Typography>
                                    <Typography
                                      className="fw-bolder"
                                      sx={{ fontSize: "13px" }}
                                    >
                                      {data.vessel}
                                    </Typography>
                                  </div>

                                  <div className="d-flex justify-content-between p-2 border-bottom border-2">
                                    <Typography sx={{ fontSize: "13px" }}>
                                      VOYAGE
                                    </Typography>
                                    <Typography
                                      className="fw-bolder"
                                      sx={{ fontSize: "13px" }}
                                    >
                                      {data.voyage}
                                    </Typography>
                                  </div>
                                  <div className="d-flex justify-content-between p-2 ">
                                    <Typography sx={{ fontSize: "13px" }}>
                                      TRANSIT TIME (PORT TO PORT)
                                    </Typography>
                                    <Typography
                                      className="fw-bolder"
                                      sx={{ fontSize: "13px" }}
                                    >
                                      {data.departureToArrival}
                                    </Typography>
                                  </div>
                                </div>
                                <div
                                  className="card w-50 m-2 border-2 border-opacity-50"
                                  style={{ background: "#F8FAFC" }}
                                >
                                  <div className="d-flex justify-content-between p-2 border-bottom border-2">
                                    <Typography sx={{ fontSize: "13px" }}>
                                      CUT OFF DATE
                                    </Typography>
                                    <Typography
                                      className="fw-bolder"
                                      sx={{ fontSize: "13px" }}
                                    >
                                      {moment(data.cutoffDate).format(
                                        "DD MMM, YYYY"
                                      )}
                                    </Typography>
                                  </div>
                                  <div className="d-flex justify-content-between p-2 border-bottom border-2">
                                    <Typography sx={{ fontSize: "13px" }}>
                                      DEPARTURE DATE
                                    </Typography>
                                    <Typography
                                      className="fw-bolder"
                                      sx={{ fontSize: "13px" }}
                                    >
                                      {moment(data.departureDate).format(
                                        "DD MMM, YYYY"
                                      )}
                                    </Typography>
                                  </div>
                                  <div className="d-flex justify-content-between p-2 ">
                                    <Typography sx={{ fontSize: "13px" }}>
                                      ARRIVAL DATE
                                    </Typography>
                                    <Typography
                                      className="fw-bolder"
                                      sx={{ fontSize: "13px" }}
                                    >
                                      {moment(data.arrivalDate).format(
                                        "DD MMM, YYYY"
                                      )}
                                    </Typography>
                                  </div>
                                </div>
                              </AccordionDetails>
                            </Accordion>
                          </div>
                        ))}
                      </>
                    ) : (
                      <div
                        style={{
                          width: "100%",
                          display: "flex",
                          justifyContent: "center",
                          position: "absolute",
                          top: "50%",
                          transform: "translateY(-50%)",
                        }}
                      >
                        No Records Found!
                      </div>
                    )}
                  </>
                )}
              </Grid>
              {sailingScheduleList?.length > 4 ? (
                <div style={{ padding: "2vh" }}>
                  <Button
                    variant={"outlined"}
                    color={"grey"}
                    style={{ textTransform: "none" }}
                    className="p-1 px-2 mt-2"
                    onClick={() => setShowMore(!showMore)}
                  >
                    {showMore ? "Show Less" : "Show More"}
                  </Button>
                </div>
              ) : null}
            </Grid>
          </Row>
        </div>
      </div>
    </div>
  );
};

export default SailingSchedules;
