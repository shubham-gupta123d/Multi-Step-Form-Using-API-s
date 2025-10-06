
import { z, ZodError, ZodSchema } from "zod";

// Step 1 – Basic Info
export const stepOneSchema = z.object({
  fullName: z
    .string()
    .min(3, "Full Name required")
    .regex(/^[A-Za-z ]+$/, "Full Name must contain only letters and spaces"),
  username: z
    .string()
    .min(3, "Username must be at least 3 characters")
    .regex(/^[A-Za-z0-9]+$/, "Username must contain only letters & Numbers (no spaces or special characters)"),
  email: z.string().email("Invalid email"),
  mobile: z.string().regex(/^\d{10}$/, "Mobile must be 10 digits"),
  gender: z.string().min(1, "Select gender"),
  country: z.string().min(1, "Select country"),
  dialCode: z.string().optional(),
});

// Step 2 – Profile Info
export const stepTwoSchema = z.object({
  bio: z
    .string()
    .min(10, "Bio must be at least 10 characters")
    .max(200, "Bio cannot exceed 200 characters"),
  dob: z.string().nonempty("Date of Birth is required"),
  picture: z
    .string()
    .nonempty("Profile picture is required"),
});



// Step 3 – Address Info
export const stepThreeSchema = z.object({
  line1: z.string().min(3, "Address Line 1 required"),
  line2: z.string().min(3, "Address Line 2 required"),
  landmark: z.string().optional(),
  zip: z.string().min(5, "Zip required"),
  state: z.string().min(1, "State required"),
  city: z.string().min(1, "City required"),
  country: z.string().min(1, "Country required"),
});

// Helper for Formik
export const toFormikValidationSchema = <T extends object>(schema: ZodSchema<T>) => {
  return (values: any) => {
    try {
      schema.parse(values);
      return {};
    } catch (err) {
      const errors: any = {};
      if (err instanceof ZodError) {
        err.errors.forEach((e) => {
          if (e.path && e.path[0]) errors[e.path[0]] = e.message;
        });
      }
      return errors;
    }
  };
};
