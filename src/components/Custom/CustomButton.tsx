import React from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: "primary" | "secondary";
}

const CustomButton: React.FC<Props> = ({ label, variant = "primary", ...props }) => {
  const base = "px-6 py-2 rounded-xl shadow-md transition font-medium focus:outline-none focus:ring-2";
  const styles = variant === "primary"
  ? "bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-semibold px-5 py-2 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ease-in-out"
  : "bg-gray-200 text-gray-800 px-5 py-2 rounded-xl shadow hover:shadow-md hover:scale-105 transition-all duration-300 ease-in-out";

  return (
    <button {...props} className={`${base} ${styles}`}>
      {label}
    </button>
  );
};

export default CustomButton;
