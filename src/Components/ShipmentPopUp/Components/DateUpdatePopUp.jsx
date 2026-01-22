import {
  styled,
  Dialog,
  DialogContent,
  Grid,
  Typography,
  Button,
} from "@mui/material";
import DatePickerComponent from "../../DatePicker/DatePicker";
import ProgressButton from "../../Button/ProgressButton";
import { VscClose } from "react-icons/vsc";
import { useEffect, useState } from "react";
import moment from "moment/moment";

const Dialogs = styled(Dialog)({
  "& .MuiDialog-paper": {
    overflowY: "unset",
    width: "35%",
    height: "60vh",
  },
});
const DateUpdatePopUp = ({
  open = false,
  close,
  onSave,
  existingEst,
  existingAct,
  eventCode,
  disableETA,
  disableATA,
}) => {
  const [estDate, setEstDate] = useState(new Date());
  const [actDate, setActDate] = useState(new Date());
  const estEventcodes = ["103", "201", "203", "306"];
  console.log(actDate);
  useEffect(() => {
    if (existingAct) {
      setActDate(existingAct);
    }

    if (existingEst) {
      setEstDate(existingEst);
    }
  }, [open]);
  return (
    <Dialogs
      open={open}
      onClose={() => close(false)}
      aria-labelledby="responsive-dialog-title"
      id="edit_profile_modal_section"
      maxWidth={"xl"}
    >
      <DialogContent style={{ display: "flex", justifyContent: "center" }}>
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
            justifyContent: "space-around",
            alignItems: "center",
            height: "52vh",
            width: "30vw",
          }}
        >
          <Typography variant="h6">Update Milestone</Typography>
          {estEventcodes.some((item) => item == eventCode) ? (
            <DatePickerComponent
              style={{ width: "100%" }}
              value={estDate}
              label={"Estimated Date"}
              setValue={setEstDate}
              disabled={disableATA}
            />
          ) : null}
          <DatePickerComponent
            style={{ width: "100%" }}
            value={actDate}
            label={"Actual Date"}
            setValue={setActDate}
            disabled={disableETA}
          />
          {/* <Typography
            sx={{ textAlign: "left", width: "100%" }}
            variant="caption"
          >
            Description (optional)
          </Typography>
          <TextareaAutosize style={{ width: "100%" }} minRows={3} /> */}
          <Grid
            container
            sx={{ display: "flex", width: "100%", justifyContent: "center" }}
          >
            {/* <Grid size={6}>

</Grid>
            <Grid size={6}>
              <ProgressButton
                onClick={() => onSave(actDate, estDate)}
                label={"Update"}
                color={"#ffffff"}
              />
            </Grid> */}
            <Grid sx={{ display: "flex", justifyContent: "center" }} size={6}>
              <Button variant="outlined" sx={{ px: 5 }} onClick={close}>
                Cancel
              </Button>
            </Grid>
            <Grid sx={{ display: "flex", justifyContent: "center" }} size={6}>
              <ProgressButton
                disabled={!actDate}
                onClick={() =>
                  onSave(
                    moment(actDate).format("YYYY-MM-DDT00:00:00"),
                    moment(estDate).format("YYYY-MM-DDT00:00:00")
                  )
                }
                label={"Update"}
                color={"#ffffff"}
              />
            </Grid>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialogs>
  );
};

export default DateUpdatePopUp;
