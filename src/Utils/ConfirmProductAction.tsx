// === ConfirmProductAction.tsx ===
import caution from "../assets/icons/caution_yellow.svg";

interface ConfirmProps {
  closeModal: () => void;
  submit: () => void;
  message?: string;
  title?: string;
  actionText?: string;
}

const ConfirmProductAction = ({ closeModal, submit, message, title, actionText }: ConfirmProps) => {
  return (
    <>
      <div
        className="fixed top-0 left-0 z-40 bg-[#0000004d] w-full h-screen flex items-center justify-center"
        onClick={closeModal}
      ></div>

      <div className="flex px-0 fixed z-50 w-full sm:w-[400px] top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="scale-in w-full rounded-2xl bg-white p-5 sm:p-10 flex flex-col gap-5 items-center">
          <div className="w-full flex flex-col gap-4 items-center">
            <div className="w-[64px] h-[64px]">
              <img src={caution} alt="caution" />
            </div>

            <h4 className="text-[#021105] text-2xl font-semibold">
              {title || "Are you sure?"}
            </h4>

            <p className="text-[#354137] text-center">
              {message || "Do you really want to proceed with this action?"}
            </p>
          </div>

          <div className="w-full h-[37px] flex gap-5">
            <div
              className="flex-1 border border-[#FEC9C1] rounded-[10px] flex items-center justify-center cursor-pointer"
              onClick={closeModal}
            >
              <p className="text-[#354137] font-semibold">Cancel</p>
            </div>

            <div
              className="flex-1 bg-[#3BD857] rounded-[10px] flex items-center justify-center cursor-pointer"
              onClick={submit}
            >
              <p className="text-white font-semibold">
                {actionText || "Confirm"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ConfirmProductAction;
