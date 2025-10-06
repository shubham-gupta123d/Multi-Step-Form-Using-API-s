
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface BasicInfo {
  fullName: string;
  username: string;
  email: string;
  mobile: string;
  gender: string;
  country: string;
  dialCode?: string;
}

export interface AddressInfo {
  line1: string;
  line2: string;
  landmark: string;
  zip: string;
  state: string;
  city: string;
  country : string
}

export interface ProfileInfo {
   picture: string;
  bio: string;
 dob: string;
 
}

export interface FormState {
  step: number;
  data: {
    basic: BasicInfo;
    address: AddressInfo;
    profile: ProfileInfo;
  };

  
}


const savedFormData = localStorage.getItem("formData");

const initialState: FormState = savedFormData
  ? JSON.parse(savedFormData)
  : {
      step: 1,
      data: {
        basic: {
          fullName: "",
          username: "",
          email: "",
          mobile: "",
          gender: "",
          country: "",
          dialCode: "",
        },
        address: {
          line1: "",
          line2: "",
          landmark: "",
          zip: "",
          state: "",
          city: "",
        },
        profile: {
          bio: "",
          dob: "",
          picture: "",
        },
      },
    };

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    nextStep: (state) => {
      state.step += 1;
     localStorage.setItem("formData", JSON.stringify(state));

    },
    prevStep: (state) => {
      if (state.step > 1) state.step -= 1;
      localStorage.setItem("formData",   JSON.stringify(state));

    },
    setStep: (state, action: PayloadAction<number>) => {
      state.step = action.payload;
      localStorage.setItem("formData",    JSON.stringify(state));

    },
    updateForm: (state, action:   PayloadAction<Partial<FormState["data"]>>) => {
      state.data = { ...state.data, ...action.payload };
      localStorage.setItem("formData", JSON.stringify(state));
    },

    resetForm: (state) => {
      state.step = 1;
      state.data = {
        basic: {
          fullName: "",
          username: "",
          email: "",
          mobile: "",
          gender: "",
          country: "",
          dialCode: "",
        },

        address: {
          line1: "",
          line2: "",
          landmark: "",
          zip: "",
          state: "",
          city: "",
          country :"",
        },
        profile: {
          bio: "",
          dob: "",
          picture: "",
        },
      };
      localStorage.removeItem("formData");
    },
  },
});

export const { nextStep, prevStep, setStep, updateForm, resetForm } = formSlice.actions;
export default formSlice.reducer;





