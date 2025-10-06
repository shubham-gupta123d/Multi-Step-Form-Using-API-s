



import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { Pencil } from "lucide-react";
import CustomButton from "../../components/Custom/CustomButton";
import SuccessModal from "../../components/Custom/SuccessModale";
import { BasicInfo, AddressInfo, ProfileInfo, setStep } from "@/store/slices/formSlice";

interface Props {
  data: {
    basic: BasicInfo;
    address: AddressInfo;
    profile: ProfileInfo;
  };
  onReset: () => void;
}

const Step4Preview: React.FC<Props> = ({ data, onReset }) => {
  const dispatch = useDispatch();
  const [isModalOpen, setIsModalOpen] = useState(false);
  

  const handleSubmit = () => {
    localStorage.setItem("formData", JSON.stringify(data));
    setIsModalOpen(true);
    
  };

  return (
    <>
      <div className="max-w-5xl mx-auto bg-gradient-to-br from-white via-blue-50 to-blue-100 shadow-xl p-8 rounded-2xl border border-blue-200 transition-all duration-300 hover:shadow-2xl">
        <h2 className="text-3xl font-bold mb-10 text-center text-green-600 tracking-wide">
          Step 4: Preview & Submit
        </h2>

       
        <div className="bg-white/90 backdrop-blur-sm shadow-sm p-6 mb-6 rounded-xl hover:shadow-md transition">
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h3 className="font-semibold text-lg text-gray-800">
              Basic Information
            </h3>
            <button
              onClick={() => dispatch(setStep(1))}
              className="text-green-600 hover:text-green-800 transition"
            >
              <Pencil className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-sm">
            <p>
              <b>Full Name:</b> {data.basic.fullName}
            </p>
            <p>
              <b>Username:</b> {data.basic.username}
            </p>
            <p>
              <b>Email:</b> {data.basic.email}
            </p>
            <p>
              <b>Mobile:</b> {data.basic.mobile}
            </p>
            <p>
              <b>Gender:</b> {data.basic.gender}
            </p>
            <p>
              <b>Country:</b> {data.basic.country}
            </p>
          </div>
        </div>


        <div className="bg-white/90 backdrop-blur-sm shadow-sm p-6 mb-6 rounded-xl hover:shadow-md transition">
          <div className="flex justify-between items-center mb-4 border-b pb-2">

            <h3 className="font-semibold text-lg text-gray-800">
              Profile Information
            </h3>
            <button
              onClick={() => dispatch(setStep(2))}
              
              className="text-green-500 hover:text-green-800 transition"
            >
              <Pencil className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-sm">
            <div className="sm:col-span-2">
              <b>Bio:</b>
              <div className="mt-1 p-3 bg-gray-50 rounded border border-gray-200 min-h-[100px] max-h-44 overflow-auto break-words text-sm">
                {data.profile.bio || "Not provided"}
              </div>
            </div>

            <p>
              <b>DOB:</b> {data.profile.dob}
            </p>

            <div className="sm:col-span-2 mt-2">
              <b>Profile Picture:</b>
              {data.profile.picture ? (
                <div className="mt-2 flex items-center gap-3">
                  <img
                    src={data.profile.picture}
                    alt="Profile"
                    className="w-28 h-28 object-cover rounded-full border-4 border-green-300 shadow-sm hover:scale-105 transition-transform"
                  />
                </div>
              ) : (
                <span className="text-gray-500 ml-1">Not Uploaded</span>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm shadow-sm p-6 mb-6 rounded-xl hover:shadow-md transition">
          <div className="flex justify-between items-center mb-4 border-b pb-2">
            <h3 className="font-semibold text-lg text-gray-800">
              Address Information
            </h3>
            <button
              onClick={() => dispatch(setStep(3))}
              className="text-green-500 hover:text-green-800 transition"
            >
              <Pencil className="w-5 h-5" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700 text-sm">

            <div className="sm:col-span-2">
              <b>Address Line 1:</b>
                <div className="mt-1 p-3 bg-gray-50 rounded border border-gray-200 break-words text-sm">
                {data.address.line1 || "Not provided"}
              </div>
            </div>
            <div className="sm:col-span-2">

              <b>Address Line 2:</b>
              <div className="mt-1 p-3 bg-gray-50 rounded border border-gray-200 break-words text-sm">
                {data.address.line2 || "Not provided"}
              </div>
            </div>
            <p>
              <b>Landmark:</b> {data.address.landmark}
            </p>
            <p>
              <b>Zip Code:</b> {data.address.zip}
            </p>
            <p>
              <b>State:</b> {data.address.state}
            </p>
            <p>
              <b>City:</b> {data.address.city}
            </p>
          </div>
        </div>

        <div className="flex justify-between mt-8">
          <CustomButton
            type="button"
            label="Reset"
            onClick={onReset}
            variant="secondary"
          />
          <CustomButton
            type="button"
            label="Submit"
            variant="primary"
            onClick={handleSubmit}
            
          />
        </div>
      </div>

  
      <SuccessModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default Step4Preview;
