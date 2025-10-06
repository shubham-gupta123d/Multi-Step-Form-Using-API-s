import React from "react";
import { CheckCircle } from "lucide-react";

interface SuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
   onReset: () => void;
}


const SuccessModal: React.FC<SuccessModalProps> = ({ isOpen, onClose, onReset, }) => {
  if (!isOpen) return null;

  const handleClose = () => {
    onClose();
    onReset();

  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-[90%] max-w-md relative animate-fadeIn text-center border border-gray-200">
    
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800 border border-gray-300 rounded-full w-7 h-7 flex items-center justify-center"
        >
          ✕
        </button>

    
        <div className="flex justify-center mb-5">
          <CheckCircle className="w-16 h-16 text-green-500" />
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-3">
          Congratulations!
        </h2>
        <p className="text-gray-600 text-sm leading-relaxed">
          Confirmation: Your application has been successfully submitted.
        </p>
        <p className="text-gray-600 text-sm mt-3 leading-relaxed">
          A confirmation email has been sent to your registered email address.
          Please monitor your inbox for the next steps.
        </p>

        <p className="text-gray-600 text-sm mt-3 leading-relaxed">
       Your details have been successfully saved.
In the meantime, we encourage you to create a Candidate Home Account to easily view and manage your applications anytime.
        </p>
      </div>
    </div>
  );
};

export default SuccessModal;
