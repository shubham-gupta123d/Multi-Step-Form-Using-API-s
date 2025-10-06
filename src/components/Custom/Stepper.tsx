import React from "react";

interface Props {
  steps: string[];
  currentStep: number;
}

const Stepper: React.FC<Props> = ({ steps, currentStep }) => {
  return (
    <div className="flex justify-between items-center mb-6">
      {steps.map((step, index) => {
        const active = index + 1 === currentStep;
        const completed = index + 1 < currentStep;

        return (
          <div
            key={step || index}  
            className={`w-12 h-12 flex items-center justify-center rounded-full border-2 transition-all duration-300
              ${active
                ? "bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-transparent shadow-lg scale-110"
                : completed
                  ? "bg-green-500 text-white border-green-500 shadow-md"
                  : "bg-white text-gray-500 border-gray-300 hover:shadow-md"}`}
          >
            {index + 1}
          </div>
        );
      })}
    </div>
  );
};

export default Stepper;
