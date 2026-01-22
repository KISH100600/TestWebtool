import Swal from "sweetalert2";

export const Toast = Swal.mixin({
  toast: true,
  position: "bottom-right",
  customClass: {
    popup: "colored-toast",
  },
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
  didOpen: (toast) => {
    toast.addEventListener("mouseenter", Swal.stopTimer);
    toast.addEventListener("mouseleave", Swal.resumeTimer);
  },
});

export const ErrorToastAlert = (title) => {
  return Toast.fire({ title, icon: "error" });
};
export const SuccessToastAlert = (title) => {
  return Toast.fire({ title, icon: "success" });
};
