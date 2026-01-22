import {
  Checkbox,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  FormControlLabel,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { brown } from "@mui/material/colors";
import ChipsSchedule from "./ChipsSchedule";
import { useDispatch, useSelector } from "react-redux";
import {
  deleteDsrScheduleRequest,
  DsrStartScheduleRequest,
} from "../../../Redux/Actions/DsrScheduleAction";
import DsrUnsubscribeModal from "./DsrUnsubscribeModal";

const ScheduleDsrModal = ({ open, close, setSchedulemodal }) => {
  const dispatch = useDispatch();
  const { dsrTriggerData } = useSelector((state) => state.DsrReport);
  const [selected, setSelected] = useState([]);
  const [error, setError] = useState({
    email: false,
    radiochecked: false,
  });
  const { themeDetails } = useSelector((state) => state.Theme);

  const [openUnsubscribe, setopenUnsubscribe] = useState(false);
  const [formInputs, setFormInputs] = useState([
    { label: "mon", status: false, title: "Mon" },
    { label: "tue", status: false, title: "Tue" },
    { label: "wed", status: false, title: "Wed" },
    { label: "thu", status: false, title: "Thu" },
    { label: "fri", status: false, title: "Fri" },
    { label: "sat", status: false, title: "Sat" },
    { label: "sun", status: false, title: "Sun" },
  ]);
  const [statusList, setStatusList] = useState([
    { title: "Booked", label: "booked", status: true },
    { title: "In Transit", label: "intransit", status: true },
    { title: "Closed", label: "closed", status: true },
    { title: "Arrived", label: "arrived", status: true },
  ]);
  useEffect(() => {
    if (dsrTriggerData) {
      setSelected(dsrTriggerData.mailId);
      setFormInputs((prev) =>
        prev.map((formIndex) => ({
          ...formIndex,
          status: dsrTriggerData.days.some((item) => item == formIndex.label),
        }))
      );
      setStatusList((prev) =>
        prev.map((statusIndex) => ({
          ...statusIndex,
          status: dsrTriggerData.statusList.some(
            (item) => item == statusIndex.label
          ),
        }))
      );
    } else {
      setSelected([]);
      setFormInputs((prev) => prev.map((item) => ({ ...item, status: false })));
      setStatusList((prev) => prev.map((item) => ({ ...item, status: false })));
    }
  }, [dsrTriggerData]);

  const handleDays = (e, index) => {
    setFormInputs((prev) =>
      prev.map((item, i) => ({
        ...item,
        status: index == i ? e.target.checked : item.status,
      }))
    );
  };

  const handleStatus = (e, index) => {
    setStatusList((prev) =>
      prev.map((item, i) => ({
        ...item,
        status: index == i ? e.target.checked : item.status,
      }))
    );
  };

  // const payload={
  //   sreport_id:"",
  //   spreset_name:"TEST",
  //   sl_no:"",
  //   link_type:"Link",
  //   sDaily:"Yes",
  //   sWeekly:"",
  //   sMonthly:"",
  //   sEmail:"rajasekar@newage-global.com"
  // }

  //This function is for trigger an Update Action

  const handleSubmit = (e) => {
    e.preventDefault();
    // const sselectedcolumn = selected.toString();
    if (!selected.length) {
      setError((prev) => {
        return { ...prev, email: true };
      });
    } else {
      setError((prev) => {
        return { ...prev, email: false };
      });
    }
    if (!formInputs.some((item) => item.status)) {
      setError((prev) => {
        return { ...prev, radiochecked: true };
      });
    } else {
      setError((prev) => {
        return { ...prev, radiochecked: false };
      });
    }
    const payload = {
      days: formInputs.filter((item) => item.status).map((item) => item.label),
      mailId: selected,
      statusList: statusList
        .filter((item) => item.status)
        .map((item) => item.label),
    };
    if (selected.length && payload.days.length) {
      dispatch(DsrStartScheduleRequest({ payload }));
      setSchedulemodal(false);
    }
  };

  //This function is trigger an Unsubscribe action

  const handleUnsubscribe = (e) => {
    e.preventDefault();
    dispatch(deleteDsrScheduleRequest());
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={close}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
        fullWidth={true}
        maxWidth="sm"
        className="schedule_header"
      >
        <DialogTitle id="alert-dialog-title">
          <p
            className="p-0"
            style={{
              fontWeight: "500",
              fontSize: "19px",
              lineHeight: "24px",
              letterSpacing: ".01em",
              color: "#181E25",
            }}
          >
            Schedule DSR
          </p>
          {/* <VscClose size={22} color='red' onClick={close} style={{position:"absolute",top:"0px",right:"0px",cursor:"pointer"}} /> */}
        </DialogTitle>
        <DialogContent>
          {/* <p className='m-0'
            style={{
              fontWeight:"500",
              fontSize:"13px",
              lineHeight:"24px",
              letterSpacing:".01em",
              // padding:"0px 10px",
              color:"#6666"
            }}
          >Email List</p> */}
          <form>
            <ChipsSchedule
              selected={selected}
              setSelected={setSelected}
              errorEmail={error}
            />
            <FormControl>
              {/* <RadioGroup
                row
                aria-labelledby="demo-row-radio-buttons-group-label"
                name="row-radio-buttons-group"
                onChange={(e) =>
                  setFormInputs((prev) => {
                    return { ...prev, schedulebasis: e.target.value };
                  })
                }
              >
                <FormControlLabel
                  value="Daily"
                  control={
                    <Radio
                      name="schedulebasis"
                      checked={formInputs?.schedulebasis === "Daily"}
                      value="Daily"
                      // onChange={(e)=>setFormInputs((prev)=>{return {...prev,schedulebasis:e.target.value}})}
                      sx={{
                        color: brown[400],
                        "&.Mui-checked": {
                          color: themeDetails.primaryBackgroundColor,
                        },
                      }}
                    />
                  }
                  label="Daily"
                />
                <FormControlLabel
                  value="weekly"
                  control={
                    <Radio
                      name="schedulebasis"
                      checked={formInputs?.schedulebasis === "Weekly"}
                      value="Weekly"
                      // onChange={(e)=>setFormInputs((prev)=>{return {...prev,schedulebasis:e.target.value}})}
                      sx={{
                        color: brown[400],
                        "&.Mui-checked": {
                          color: themeDetails.primaryBackgroundColor,
                        },
                      }}
                    />
                  }
                  label="Weekly"
                />
              </RadioGroup>
              {error.radiochecked && (
                <FormHelperText style={{ color: "#d32f2f", marginLeft: "0px" }}>
                  Please Select Daily / Weekly
                </FormHelperText>
              )} */}
              {/* {formInputs?.schedulebasis === "Weekly" && ( */}
              <Typography variant="subtitle2">Report Days</Typography>
              <div className="checkbox">
                {/*<Checkbox control={<Checkbox />} label="Booked" style={{color:"red"}}/> */}
                {formInputs.map((item, index) => (
                  <FormControlLabel
                    key={item.label}
                    value={item.label}
                    control={
                      <Checkbox
                        value={item.status}
                        checked={item.status}
                        name={item.label}
                        onChange={(e) => handleDays(e, index)}
                        sx={{
                          color: brown[400],
                          "&.Mui-checked": {
                            color: themeDetails.primaryBackgroundColor,
                          },
                        }}
                      />
                    }
                    label={item.title}
                    labelPlacement="end"
                  />
                ))}
              </div>
              {/* )} */}
              <Typography variant="subtitle2">Status</Typography>

              <div className="checkbox">
                {/*<Checkbox control={<Checkbox />} label="Booked" style={{color:"red"}}/> */}
                {statusList.map((item, index) => (
                  <FormControlLabel
                    value={item.label}
                    key={item.label}
                    control={
                      <Checkbox
                        checked={item.status}
                        name={item.label}
                        value={item.label}
                        onChange={(e) => handleStatus(e, index)}
                        sx={{
                          color: brown[400],
                          "&.Mui-checked": {
                            color: themeDetails.primaryBackgroundColor,
                          },
                        }}
                      />
                    }
                    label={item.title}
                    labelPlacement="end"
                  />
                ))}
              </div>
            </FormControl>
            {/* </DialogContent>
        // <DialogActions> */}
            <div
              style={{ justifyContent: "space-around" }}
              className="button_propety d-flex mt-4"
            >
              <button
                className="dsr_btn"
                style={{
                  padding: "5px 22px",
                  border: "2px solid #0DA3DE",
                  backgroundColor: "#ffff",
                  color: themeDetails.primaryBackgroundColor,
                  borderRadius: "7px",
                  fontSize: "16px",
                  fontWeight: "400",
                  lineHeight: "23px",
                  letterSpacing: ".01em",
                }}
                onClick={handleUnsubscribe}
              >
                Unsubscribe DSR
              </button>
              <button
                onClick={(e) => {
                  return e.preventDefault(), setSchedulemodal(false);
                }}
                style={{
                  padding: "5px 26px",
                  border: "2px solid #0DA3DE",
                  backgroundColor: "#ffff",
                  color: themeDetails.primaryBackgroundColor,
                  borderRadius: "7px",
                  fontSize: "16px",
                  fontWeight: "400",
                  lineHeight: "23px",
                  letterSpacing: ".01em",
                }}
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                style={{
                  padding: "5px 26px",
                  backgroundColor: themeDetails.primaryBackgroundColor,
                  color: "#fff",
                  border: "2px solid #0DA3DE",
                  borderRadius: "7px",
                  fontSize: "16px",
                  fontWeight: "400",
                  lineHeight: "23px",
                  letterSpacing: ".01em",
                }}
              >
                Update
              </button>
              {/* <Form /> */}
            </div>
            {/* </DialogActions> */}
          </form>
        </DialogContent>
      </Dialog>
      {/* <DsrSuccessModal
        open={openSuccess}
        close={() => setopenSuccess(false)}
        setopenSuccess={setopenSuccess}
      /> */}
      <DsrUnsubscribeModal
        open={openUnsubscribe}
        close={() => setopenUnsubscribe(false)}
        setopenUnsubscribe={setopenUnsubscribe}
      />
    </>
  );
};

export default ScheduleDsrModal;
