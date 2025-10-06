import React from "react";
import { useField } from "formik";

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string;
  as?: "input" | "textarea";
  maxLength?: number;
}

const CustomInput: React.FC<Props> = ({ label, as = "input", maxLength, ...props }) => {
  const [field, meta] = useField(props.name);

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label} <span className="text-red-500">*</span>
      </label>

      {as === "textarea" ? (
        <textarea
          {...field}
          {...props}
          
          maxLength={maxLength}
          className={`w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 
            focus:border-indigo-500 outline-none transition resize-none overflow-auto min-h-[120px] 
            ${meta.touched && meta.error ? "border-red-500" : "border-gray-300"}`}
        />
      ) : (
        <input
          {...field}
          {...props}
          className={`w-full px-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 
            focus:border-indigo-500 outline-none transition 
            ${meta.touched && meta.error ? "border-red-500" : "border-gray-300"}`}
        />
      )}

      {meta.touched && meta.error && (
        <p className="text-red-500 text-xs mt-1">{meta.error}</p>
      )}
    </div>
  );
};

export default CustomInput;
