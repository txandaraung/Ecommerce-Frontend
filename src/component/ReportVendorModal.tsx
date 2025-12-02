import React from "react";

interface ReportVendorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (report: { reason: string; message?: string }) => void;
}

const ReportVendorModal: React.FC<ReportVendorModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [reason, setReason] = React.useState("");
  const [message, setMessage] = React.useState("");
  // const [id, setId] = React.useState(0);

  const handleSubmit = () => {
    if (!reason) return alert("Please select a reason.");
    onSubmit({reason, message });
    setReason("");
    setMessage("");
    // setId(0);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg p-6 w-[95%] sm:w-[400px] shadow-xl animate-fade-in">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Report Vendor</h2>

        <label className="block text-sm font-medium text-gray-700 mb-1">Reason</label>
        <select
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          className="w-full border rounded-md p-2 mb-4 text-gray-700 focus:outline-none focus:ring focus:ring-yellow-500"
        >
          <option value="">-- Select Reason --</option>
          <option value="Fake product">Fake product</option>
          <option value="Scam or fraud">Scam or fraud</option>
          <option value="Inappropriate behavior">Inappropriate behavior</option>
          <option value="Others">Others</option>
        </select>

        <label className="block text-sm font-medium text-gray-700 mb-1">Message (optional)</label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Give us more context..."
          className="w-full border rounded-md p-2 text-sm text-gray-700 focus:outline-none focus:ring focus:ring-yellow-500 mb-4"
        />

        <div className="flex justify-end gap-2 mt-4">
          <button
            onClick={onClose}
            className="bg-gray-100 text-gray-800 px-4 py-2 rounded hover:bg-gray-200 transition"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700 transition"
          >
            Submit Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportVendorModal;
