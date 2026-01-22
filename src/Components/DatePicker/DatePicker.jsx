import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

const DatePickerComponent = ({ value, setValue, label, disabled }) => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        sx={{ width: "100%" }}
        label={label}
        value={dayjs(value)}
        onChange={(newValue) => {
          const utcValue = dayjs(newValue).toDate();
          setValue(utcValue);
        }}
        format="DD-MMM-YYYY" // dd-MMM-yyyy format
        disabled={disabled}
      />
    </LocalizationProvider>
  );
};

export default DatePickerComponent;
