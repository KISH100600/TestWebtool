import {
  styled,
  Dialog,
  DialogContent,
  Grid,
  Typography,
  Button,
} from "@mui/material";
import { VscClose } from "react-icons/vsc";
import ProgressButton from "../Button/ProgressButton";

const Dialogs = styled(Dialog)({
  "& .MuiDialog-paper": {
    overflowY: "unset",
    width: "25%",
    height: "35vh",
  },
});

const ConfirmationPopup = ({ open, close, label, onConfirm }) => {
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
            justifyContent: "space-between",
            alignItems: "center",
            height: "25vh",
            width: "30vw",
          }}
        >
          <Typography
            color="primary"
            sx={{ textDecoration: "underline" }}
            variant="h6"
          >
            Confirmation
          </Typography>
          <Typography variant="body2" sx={{ textAlign: "center" }}>
            {label}
          </Typography>

          <Grid
            container
            sx={{
              display: "flex",
              justifyContent: "space-around",
              width: "100%",
            }}
            spacing={2}
          >
            <Grid
              sx={{
                display: "flex",
                justifyContent: "space-around",
              }}
              size={6}
            >
              <Button variant="outlined" onClick={close}>
                Cancel
              </Button>
            </Grid>
            <Grid
              sx={{
                display: "flex",
                justifyContent: "space-around",
              }}
              size={6}
            >
              <ProgressButton
                onClick={onConfirm}
                label={"Confirm"}
                color={"#ffffff"}
              />
            </Grid>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialogs>
  );
};

export default ConfirmationPopup;
