import React, { useState, useEffect } from "react";
import { Formik, Form } from "formik";
import CustomInput from "../../components/Custom/CustomInput";
import CustomSelect from "../../components/Custom/CustomSelect";
import CustomButton from "../../components/Custom/CustomButton";
import { AddressInfo } from "@/store/slices/formSlice";

import states from "@/utils/IndiaLocations.json";

import { stepThreeSchema, toFormikValidationSchema } from "@/utils/validationSchema";

interface Props {
  onNext: (data: AddressInfo) => void;
  onBack: () => void;
  initialValues: AddressInfo;
  countries: { value: string; label: string }[];
}


interface AddressInfoWithCountry extends AddressInfo {
  country: string;
}

const Step3Address: React.FC<Props> = ({ onNext, onBack, initialValues, countries }) => {
  const [selectedCountry, setSelectedCountry] = useState("India");
  const [stateOptions, setStateOptions] = useState<{ value: string; label: string }[]>([]);
  const [cityOptions, setCityOptions] = useState<{ value: string; label: string }[]>([]);

  type StatesType = typeof states;

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Step 3: Address Info</h2>
      <Formik
        initialValues={{ ...initialValues, country: "India" } as AddressInfoWithCountry}
        validate={toFormikValidationSchema(stepThreeSchema)}
        onSubmit={onNext}
      >
        {({ values, setFieldValue, errors, touched }) => {
          // Update state options when country changes
          useEffect(() => {
            if (selectedCountry in states) {
              const countryStates = states[selectedCountry as keyof StatesType];
              const statesList = Object.keys(countryStates).map((state) => ({
                value: state,
                label: state,
              }));
              setStateOptions(statesList);
            } else {
              setStateOptions([]);
            }
            setFieldValue("state", "");
            setFieldValue("city", "");
          }, [selectedCountry, setFieldValue]);

  
          useEffect(() => {
            if (
              values.state &&
              selectedCountry in states &&
              values.state in states[selectedCountry as keyof StatesType]

            ) {
              const countryStates = states[selectedCountry as keyof StatesType];
              const citiesList = countryStates[values.state as keyof typeof countryStates].map(
                (city: string) => ({
                  value: city,
                  label: city,
                })
              );
              setCityOptions(citiesList);
            } else {
              setCityOptions([]);
            }
            setFieldValue("city", "");
          }, [values.state, selectedCountry, setFieldValue]);

          return (
            <Form>
              <CustomInput
                name="line1"
                label="Address Line 1"
                placeholder="123 Main St"
                 as="textarea"
                maxLength={80}
                error={touched.line1 && errors.line1 ? String(errors.line1) : ""}
              />

              <CustomInput
                name="line2"
                label="Address Line 2"

                placeholder="Apt, Suite, etc."
                error={touched.line2 && errors.line2 ? String(errors.line2) : ""}
              />

              <CustomInput
                name="landmark"
                label="Landmark"

                placeholder="Near Park"
                error={touched.landmark && errors.landmark ? String(errors.landmark) : ""}
              />

              <CustomSelect
                name="country"
                label="Country"
                options={countries}

                disabled
                error={touched.country && errors.country ? String(errors.country) : ""}
              />

              <CustomSelect
                name="state"
                label="State"
                options={stateOptions}
                onChange={(option: any) => {
                  setFieldValue("state", option.value);
                  setFieldValue("city", "");
                }}
                error={touched.state && errors.state ? String(errors.state) : ""}
              />

              <CustomSelect
                name="city"
                label="City"
                options={cityOptions}
                
                onChange={(option: any) => setFieldValue("city", option.value)}
                error={touched.city && errors.city ? String(errors.city) : ""}
              />

              <CustomInput
                name="zip"
                label="ZIP Code"
                placeholder="10001"
                error={touched.zip && errors.zip ? String(errors.zip) : ""}
              />

              <div className="flex justify-between mt-6">
                <CustomButton type="button" label="Back" onClick={onBack} />
                <CustomButton type="submit" label="Next" />
              </div>
            </Form>
          );
        }}
      </Formik>
    </div>
  );
};

export default Step3Address;
