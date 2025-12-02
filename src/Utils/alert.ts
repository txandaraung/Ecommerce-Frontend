import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

const baseToast = Swal.mixin({
  toast: true,
  position: "bottom-end", // right-bottom
  showConfirmButton: false,
  timer: 3000,
  timerProgressBar: false,
  customClass: {
    popup: 'custom-swal-toast'
  },
  didOpen: (toast) => {
    toast.addEventListener('mouseenter', Swal.stopTimer);
    toast.addEventListener('mouseleave', Swal.resumeTimer);
  }
});

export const showToastSuccess = (message: string) => {
  baseToast.fire({
    icon: "success",
    title: message,
  });
};

export const showToastError = (message: string) => {
  baseToast.fire({
    icon: "error",
    title: message,
  });
};
