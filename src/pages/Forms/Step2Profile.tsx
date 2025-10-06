



import React, { useState, useEffect } from "react";
import { Formik, Form } from "formik";
import CustomInput from "@/components/Custom/CustomInput";
import CustomButton from "@/components/Custom/CustomButton";
import { stepTwoSchema, toFormikValidationSchema } from "@/utils/validationSchema";

interface ProfileInfo {
  bio: string;
  dob: string;
  picture: string;
}

interface Props {
  onNext: (data: ProfileInfo) => void;
  onBack: () => void;

  initialValues?: ProfileInfo;
}

const Step2Profile: React.FC<Props> = ({ onNext, onBack, initialValues }) => {

  const SERVER_STORE = "https://0694857c54a5.ngrok-free.app/storage/";


  const [uploadedUrl, setUploadedUrl] = useState<string>(
    initialValues?.picture || ""
    
  );
  const [preview, setPreview] = useState<string | null>(
    initialValues?.picture || null
  );

         const [isUploading, setIsUploading] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem     ("profileInfo");
    if (saved) {

      const profile: ProfileInfo = JSON.parse(saved);

      setUploadedUrl(profile.picture || "");
      setPreview(profile.picture || null);
      
    }
  }, []);

  const handleFileChange = async  (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setPreview(URL.createObjectURL(file));

    const formData = new FormData();
    formData.append("file", file);

    try {
      setIsUploading(true);

      // using Ravi Lodhi Server ..................

           const res = await fetch("https://0694857c54a5.ngrok-free.app/upload/", {
        method: "POST",

        body: formData,
      });

      if (!res.ok) throw new Error(`Upload failed: ${res.statusText}`);
      const data = await res.json();

      const newURL = SERVER_STORE + data.meta.filename;
      setUploadedUrl(newURL);

      setPreview(newURL);

      const savedProfile: ProfileInfo = {
        bio: initialValues?.bio || "",
        dob: initialValues?.dob || "",
        picture: newURL,
      };
      localStorage.setItem("profileInfo", JSON.stringify(savedProfile));
    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = (values: ProfileInfo) => {
    if (!uploadedUrl) {
      alert("Profile picture is required!");
      return;
    }

    const updatedProfile: ProfileInfo = {
      ...values,
      picture: uploadedUrl,
    };

    localStorage.setItem("profileInfo", JSON.stringify(updatedProfile));
    onNext(updatedProfile);
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Profile Info</h2>

      <Formik
        enableReinitialize
        initialValues={{

          bio: initialValues?.bio || "",
          dob: initialValues?.dob || "",
          picture: uploadedUrl || initialValues?.picture || "",

        }}
        validate={toFormikValidationSchema(stepTwoSchema)}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <Form className="space-y-4">

            <div>
              <label className="block mb-1 font-medium">Profile Picture</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}

                className="cursor-pointer"
              />
              {isUploading && <p className="text-blue-500 mt-1">Uploading...</p>}
              {preview && (
                <img
                  src={preview}
                  alt="Preview"
                  className="w-32 h-32 mt-2 rounded-full border object-cover"
                />
              )}
            
              {!uploadedUrl && (
                <p className="text-red-600 text-sm mt-1">
                  Profile picture is required
                </p>
              )}
            </div>
<CustomInput
  name="bio"
  label="Bio"
  placeholder="Tell us about yourself"
  as="textarea" 
  className="w-full min-h-[120px] p-3 border border-gray-300 rounded-md resize-none overflow-auto focus:outline-none focus:ring-2 focus:ring-blue-400 text-gray-800"
  maxLength={200}
/>

          

    <CustomInput
  name="dob"
  label="Date of Birth"
  type="date"
  max="2015-12-31"
/>

            
 <div className="flex justify-between mt-6">
              <CustomButton type="button" label="Back" onClick={onBack} />
                      <CustomButton
                type="submit"
                label={isUploading ? "Uploading..." : "Next"}
                disabled={isUploading}
              />
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Step2Profile;

