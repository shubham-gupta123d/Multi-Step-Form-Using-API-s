
import React from "react";
import { Formik, Form } from "formik";
import { stepOneSchema, toFormikValidationSchema } from "@/utils/validationSchema";
import CustomInput from "@/components/Custom/CustomInput";
import CustomSelect from "@/components/Custom/CustomSelect";
import CustomButton from "@/components/Custom/CustomButton";
import { BasicInfo } from "@/store/slices/formSlice";

interface CountryOption {
  value: string;
  label: string;
  dialCode?: string;
}

interface Props {
  onNext: (data: BasicInfo) => void;
  initialValues: BasicInfo;
  countries: CountryOption[];
}

const Step1BasicInfo: React.FC<Props> = ({ onNext, initialValues, countries }) => {
  return (
    <div>
      <h2 className="text-xl font-bold mb-4"> Basic Information</h2>

      <Formik
        initialValues={initialValues}
        validate={toFormikValidationSchema(stepOneSchema)}

             onSubmit={(values) => onNext(values as BasicInfo)}
      >
        {({ errors, touched, values }) => (
          <Form>
            <CustomInput
              name="fullName"
              label="Full Name"
              placeholder="John Doe"
              error={touched.fullName && errors.fullName ?
                 String(errors.fullName) : ""}
            />

            <CustomInput
              name="username"
              label="Username"
              placeholder="johndoe"
              error={touched.username && errors.username ? String(errors.username) : ""}
            />

            <CustomInput
              name="email"
              label="Email"
              type="email"
              placeholder="example@gmail.com"
              error={touched.email && errors.email ? String(errors.email) : ""}
            />

         
    <div className="mb-4">
  <label className="block text-sm font-medium mb-1">Mobile</label>

  <div className="flex items-center gap-2">

    <div className="w-1/4">
      <CustomInput
        name="dialCode"
        label=""
        placeholder="+91"
        className="h-11 rounded-l-md border border-r-0 text-center"
        maxLength={4} 
      />
    </div>

  
    <div className="flex-1">
      <CustomInput
        name="mobile"
        label=""
        placeholder="1234567890"
        className="h-11 rounded-r-md border border-l-0 w-full max-w-[200px]"
        maxLength={10}
        error={touched.mobile && errors.mobile ? String(errors.mobile) : ""}
      />
    </div>
  </div>
</div>





            <CustomSelect
              name="gender"
              label="Gender"
              options={[
                { value: "male", label: "Male" },
                { value: "female", label: "Female" },

                { value: "other", label: "Other" },
              ]}
              error={touched.gender && errors.gender ? String(errors.gender) : ""}
            />
            

            {/* // Only working in india but i've added api all country but we are working in india so please choose india ok  */}
             <CustomSelect
              name="country"
              label="Country"

              options={countries}

              error={touched.country && errors.country ?   String(errors.country) : ""}
             
            />

            <div className="flex justify-end mt-6">
              <CustomButton type="submit" label="Next"    variant="primary" />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Step1BasicInfo;
