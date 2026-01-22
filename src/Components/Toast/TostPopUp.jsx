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
import { useEffect } from "react";

const Dialogs = styled(Dialog)({
  "& .MuiDialog-paper": {
    overflowY: "unset",
    width: "25%",
    height: "10vh",
  },
});

const ToastPopUp = ({ open, close, label }) => {
  useEffect(() => {
    setTimeout(() => close(), 3000);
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
            justifyContent: "space-between",
            alignItems: "center",
            height: "10vh",
            width: "30vw",
          }}
        >
          <Typography
            color="primary"
            sx={{ textDecoration: "underline" }}
            variant="h6"
          >
            {label}
          </Typography>
        </Grid>
      </DialogContent>
    </Dialogs>
  );
};

export default ToastPopUp;
