import { z } from "zod";

// Student Login Schema
export const studentLoginSchema = z.object({
  studentId: z
    .string()
    .min(1, "Student ID is required")
    .min(5, "Student ID must be at least 5 characters"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

// Institute Login Schema
export const instituteLoginSchema = z.object({
  instituteCode: z
    .string()
    .min(1, "Institute Code is required")
    .min(4, "Institute Code must be at least 4 characters"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

// State Officer Login Schema
export const stateOfficerLoginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
});

// Ministry Admin Login Schema
export const ministryAdminLoginSchema = z.object({
  username: z
    .string()
    .min(1, "Username is required")
    .min(4, "Username must be at least 4 characters"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});

// Student Registration Schema
export const studentRegisterSchema = z
  .object({
    fullName: z
      .string()
      .min(1, "Full name is required")
      .min(3, "Full name must be at least 3 characters")
      .max(50, "Full name must not exceed 50 characters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
    phoneNumber: z
      .string()
      .min(1, "Phone number is required")
      .regex(
        /^[6-9]\d{9}$/,
        "Phone number must be a valid 10-digit Indian number",
      ),
    studentId: z
      .string()
      .min(1, "Student ID is required")
      .min(5, "Student ID must be at least 5 characters"),
    instituteCode: z.string().min(1, "Institute code is required"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain uppercase, lowercase, and number",
      ),
    confirmPassword: z.string().min(1, "Confirm password is required"),
    termsAccepted: z
      .boolean()
      .refine(
        (val) => val === true,
        "You must accept the terms and conditions",
      ),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// Institute Registration Schema
export const instituteRegisterSchema = z
  .object({
    instituteName: z
      .string()
      .min(1, "Institute name is required")
      .min(3, "Institute name must be at least 3 characters"),
    instituteCode: z
      .string()
      .min(1, "Institute code is required")
      .min(4, "Institute code must be at least 4 characters"),
    email: z
      .string()
      .min(1, "Email is required")
      .email("Invalid email address"),
    phoneNumber: z
      .string()
      .min(1, "Phone number is required")
      .regex(/^[0-9]{10}$/, "Phone number must be a valid 10-digit number"),
    address: z
      .string()
      .min(1, "Address is required")
      .min(10, "Address must be at least 10 characters"),
    state: z.string().min(1, "State is required"),
    password: z
      .string()
      .min(1, "Password is required")
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain uppercase, lowercase, and number",
      ),
    confirmPassword: z.string().min(1, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

// Scholarship Application Schema
export const scholarshipApplicationSchema = z.object({
  schemeId: z.string().min(1, "Please select a scheme"),
  fatherName: z
    .string()
    .min(1, "Father/Guardian name is required")
    .min(3, "Father/Guardian name must be at least 3 characters"),
  motherName: z
    .string()
    .min(1, "Mother name is required")
    .min(3, "Mother name must be at least 3 characters"),
  income: z
    .string()
    .min(1, "Annual family income is required")
    .regex(/^\d+$/, "Income must be a valid number"),
  caste: z.enum(["General", "OBC", "SC", "ST", "EWS"], {
    errorMap: () => ({ message: "Please select a valid caste category" }),
  }),
  bankAccountNumber: z
    .string()
    .min(1, "Bank account number is required")
    .min(10, "Bank account number must be at least 10 digits"),
  ifscCode: z
    .string()
    .min(1, "IFSC code is required")
    .regex(/^[A-Z0-9]{11}$/, "IFSC code must be valid"),
  documents: z
    .array(z.string())
    .min(1, "At least one document must be uploaded"),
});

// Contact Form Schema
export const contactFormSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(3, "Full name must be at least 3 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(
      /^[6-9]\d{9}$/,
      "Phone number must be a valid 10-digit Indian number",
    ),
  queryCategory: z.string().min(1, "Please select a query category"),
  message: z
    .string()
    .min(1, "Message is required")
    .min(10, "Message must be at least 10 characters")
    .max(1000, "Message must not exceed 1000 characters"),
});

// Profile Update Schema
export const profileUpdateSchema = z.object({
  fullName: z
    .string()
    .min(1, "Full name is required")
    .min(3, "Full name must be at least 3 characters"),
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(
      /^[6-9]\d{9}$/,
      "Phone number must be a valid 10-digit Indian number",
    ),
  address: z
    .string()
    .min(1, "Address is required")
    .min(10, "Address must be at least 10 characters"),
});

// Validation utility function
export const validateForm = (schema, data) => {
  try {
    const validatedData = schema.parse(data);
    return { success: true, data: validatedData, errors: {} };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedErrors = {};
      error.errors.forEach((err) => {
        const path = err.path.join(".");
        formattedErrors[path] = err.message;
      });
      return { success: false, data: null, errors: formattedErrors };
    }
    return {
      success: false,
      data: null,
      errors: { general: "Validation failed" },
    };
  }
};

// Safe parse for async validation
export const validateFormAsync = async (schema, data) => {
  try {
    const result = await schema.parseAsync(data);
    return { success: true, data: result, errors: {} };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const formattedErrors = {};
      error.errors.forEach((err) => {
        const path = err.path.join(".");
        formattedErrors[path] = err.message;
      });
      return { success: false, data: null, errors: formattedErrors };
    }
    return {
      success: false,
      data: null,
      errors: { general: "Validation failed" },
    };
  }
};
