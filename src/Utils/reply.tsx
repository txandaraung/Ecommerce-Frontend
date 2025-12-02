import { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { showToastError, showToastSuccess } from "./alert";
// import ButtonLoader from "../../../components/ui/ButtonLoader"; // Uncomment if available

interface Product {
  id: number;
  title: string;
}

interface Item {
  id: number;
  productId: number;
  message: string;
  rating: number;
  userEmail: string;
  product: Product;
  createdAt: string;
}

interface Props {
  closeModal: () => void;
  item: Item;
}

const Reply = ({ closeModal, item }: Props) => {
  const [comment, setComment] = useState("");
  const [required, setRequired] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleReply = async () => {
    if (!comment) {
      setRequired(true);
      return;
    }

    setIsLoading(true);

    try {
      const token = localStorage.getItem("token"); // assuming it's saved like that
      if (!token) {
        toast.error("You are not logged in", { position: "top-right" });
        return;
      }

      const response = await axios.post(
        `http://localhost:9090/api/v1/feedback/${item.id}/reply`,
        { reply: comment },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
       console.log(response)

     showToastSuccess("Reply Sent Successfully")
      closeModal();
    } catch (error: any) {
      console.error(error);
      showToastError(error)
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div
        className="fixed top-0 left-0 z-40 bg-[#0000004d] w-full h-screen flex items-center justify-center "
        onClick={closeModal}
      ></div>

      <div className="flex px-6 fixed z-50 w-full sm:w-[500px] top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="scale-in w-full rounded-2xl bg-white p-5 sm:p-10 flex flex-col gap-5 ">
          <p className="text-[#021105] text-lg font-semibold ">
            Reply to Feedback
          </p>

          <div className="w-full flex flex-col gap-2">
            <label>
              Your reply <span className="text-red-500 ">* </span>
              {required && (
                <span className="text-red-500 text-sm italic ">
                  required field
                </span>
              )}
            </label>
            <div className="w-full h-[130px] flex rounded-[10px] border overflow-hidden ">
              <textarea
                className="w-full p-2 resize-none outline-none border-none "
                placeholder="Type your reply here..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              ></textarea>
            </div>
          </div>

          <div className="w-full h-[37px] flex gap-5 ">
            <div
              className="flex-1 border border-[#FEC9C1] rounded-[10px] flex items-center justify-center cursor-pointer "
              onClick={closeModal}
            >
              <p className="text-[#354137] font-semibold">Cancel</p>
            </div>

            {isLoading ? (
              <div className="flex-1 bg-[#3BD857] rounded-[10px] flex items-center justify-center cursor-not-allowed ">
                {/* <ButtonLoader /> */}
                <p className="text-white font-semibold animate-pulse">Sending...</p>
              </div>
            ) : (
              <div
                className="flex-1 bg-[#3BD857] rounded-[10px] flex items-center justify-center cursor-pointer "
                onClick={handleReply}
              >
                <p className="text-white font-semibold ">Send Reply</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Reply;
