



import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { nextStep, prevStep, resetForm, updateForm } from "@/store/slices/formSlice";
import Stepper from "@/components/Custom/Stepper";
import Step1BasicInfo from "@/pages/Forms/Step1BasicInfo";
import Step2Profile from "@/pages/Forms/Step2Profile";
import Step3Address from "@/pages/Forms/Step3Address";
import Step4Preview from "@/pages/Forms/Step4Preview";
import { fetchCountries, CountryOption } from "@/store/api/countries";

export default function MultiStepForm() {

  const dispatch = useDispatch();
  const step = useSelector((state: RootState) => state.form.step);
  const formData = useSelector((state: RootState) => state.form.data);

  const [countries, setCountries] = useState<CountryOption[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch countries on mount
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchCountries();
        setCountries(data);
      } catch (err) {
        console.error("Failed to fetch countries", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const steps = ["Basic Info", "Profile Info", "Address Info", "Preview"];

  // Step handlers
  const handleNextBasic = (data: any) => {
    dispatch(updateForm({ basic: data }));
    dispatch(nextStep());
  };

  const handleNextProfile = (data: any) => {
    dispatch(updateForm({ profile: data }));
    dispatch(nextStep());
  };

  const handleNextAddress = (data: any) => {
    dispatch(updateForm({ address: data }));
    dispatch(nextStep());
  };

  const handleBack = () => dispatch(prevStep());
  const handleReset = () => dispatch(resetForm());

  return (
    <div className=" w-full md:w-full lg:w-1/2 mx-auto p-6 shadow-lg rounded-xl bg-white mt-6">
      <h1 className="text-2xl font-bold mb-4 text-center">Multi Step Form</h1>
      <Stepper steps={steps} currentStep={step} />

      {step === 1 && (
        <Step1BasicInfo
          onNext={handleNextBasic}
          initialValues={formData.basic}
          countries={countries}
        />
      )}

      {step === 2 && (
        <Step2Profile
          onNext={handleNextProfile}
          onBack={handleBack}
          initialValues={formData.profile}
        />
      )}

      {step === 3 && (
        <Step3Address
          onNext={handleNextAddress}
          onBack={handleBack}
          initialValues={{
            ...formData.address,
            country:
              formData.address?.country ||
              formData.basic?.country ||
              "India", // default fallback
          }}
          countries={countries}
        />
      )}

      {step === 4 && (
        <Step4Preview onBack={handleBack} onReset={handleReset} data={formData} />
      )}
    </div>
  );
}
