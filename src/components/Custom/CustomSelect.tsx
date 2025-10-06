


import React from "react";
import { FieldHookConfig, useField, useFormikContext } from "formik";

interface Option {
  value: string;
  label: string;
  dialCode?: string;
}

interface Props {
  label: string;
  options: Option[];
  error?: string;
  disabled?: boolean; 
  requires?: boolean
}



const CustomSelect: React.FC<Props & FieldHookConfig<string>> = ({
  label,
  options,
  disabled = false, 
  ...props
}) => {
  const [field, meta] = useField<string>(props as FieldHookConfig<string>);
  const { setFieldValue } = useFormikContext<any>();

      const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (disabled) return; 


    const selectedValue = e.target.value;

      const selectedOption = options.find((o) => o.value === selectedValue);
    setFieldValue(field.name, selectedValue);


        if (selectedOption?.dialCode) {
      setFieldValue("dialCode", selectedOption.dialCode);
    } else {
      setFieldValue("dialCode", "");
    }
  };

  return (
    <div className="mb-4">
     <label className="block text-sm font-medium text-gray-700 mb-1">

        {label} <span className="text-red-500">*</span>
      </label>
      <select
        {...field}
        onChange={handleChange}
        disabled={disabled} 
 
                  className={`lg:w-full md:w-full w-full px-4 py-2 border rounded-xl outline-none transition 

          focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500

                ${disabled ? "bg-gray-100 cursor-not-allowed" : "bg-white"}
          ${meta.touched && meta.error ? "border-red-500" : "border-gray-300"}`}
      >
        <option value="">   Select {label}</option>
        {options.map((opt) => (

          <option key=    {opt.value} value={opt.value}>
            
            {opt.label}
          </option>
        ))}
      </select>
      {meta.touched && meta.error && (
        <p className="text-red-500 text-xs mt-1">{meta.error}</p>
      )}
    </div>
  );
};

export default CustomSelect;
