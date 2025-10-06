import React, { useEffect, useState } from "react";
import Step1BasicInfo from "@/pages/Forms/Step1BasicInfo";
import { fetchCountries, CountryOption } from "@/store/api/countries";
import { BasicInfo } from "@/store/slices/formSlice";

const FormWizard: React.FC = () => {
  const [countries, setCountries] = useState<CountryOption[]>([]);
  const [loading, setLoading] = useState(false);

  const initialValues: BasicInfo = {
    fullName: "",
    username: "",
    email: "",
    mobile: "",
    gender: "",
    country: "",
    dialCode: "",
  };

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const opts = await fetchCountries();
        setCountries(opts);
      } catch (err) {
        console.error("Countries fetch failed", err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function handleNext(data: BasicInfo) {
    console.log("Step1 values", data);
  }

  return (
    <div>
      {loading ? (
        <div>Loading countries…</div>
      ) : (
        <Step1BasicInfo
          onNext={handleNext}
          initialValues={initialValues}
          countries={countries}
        />
      )}
    </div>
  );
};

export default FormWizard;
