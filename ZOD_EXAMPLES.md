# Zod Integration Examples

## Complete Implementation Examples

### Example 1: Simple Form with Inline Validation

```javascript
import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { validateForm, contactFormSchema } from "../../utils/validationSchemas";

export function SimpleContactForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    queryCategory: "",
    message: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user starts typing
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validation = validateForm(contactFormSchema, formData);

    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    console.log("Submitted:", validation.data);
    // Handle successful submission
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group className="mb-3">
        <Form.Label>Full Name</Form.Label>
        <Form.Control
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          isInvalid={!!errors.fullName}
        />
        {errors.fullName && (
          <Form.Control.Feedback type="invalid">
            {errors.fullName}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          isInvalid={!!errors.email}
        />
        {errors.email && (
          <Form.Control.Feedback type="invalid">
            {errors.email}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Phone</Form.Label>
        <Form.Control
          name="phoneNumber"
          value={formData.phoneNumber}
          onChange={handleChange}
          isInvalid={!!errors.phoneNumber}
        />
        {errors.phoneNumber && (
          <Form.Control.Feedback type="invalid">
            {errors.phoneNumber}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Query Category</Form.Label>
        <Form.Select
          name="queryCategory"
          value={formData.queryCategory}
          onChange={handleChange}
          isInvalid={!!errors.queryCategory}
        >
          <option value="">Select...</option>
          <option value="general">General</option>
          <option value="technical">Technical</option>
        </Form.Select>
        {errors.queryCategory && (
          <Form.Control.Feedback type="invalid">
            {errors.queryCategory}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Message</Form.Label>
        <Form.Control
          as="textarea"
          rows={4}
          name="message"
          value={formData.message}
          onChange={handleChange}
          isInvalid={!!errors.message}
        />
        {errors.message && (
          <Form.Control.Feedback type="invalid">
            {errors.message}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Button type="submit">Submit</Button>
    </Form>
  );
}
```

### Example 2: Form with Custom Hook

```javascript
import { useValidatedForm } from "../../utils/formHooks";
import {
  validateForm,
  studentRegisterSchema,
} from "../../utils/validationSchemas";
import { Form, Button, Alert } from "react-bootstrap";

export function RegistrationFormWithHook() {
  const {
    values,
    errors,
    touched,
    isSubmitting,
    submitError,
    submitSuccess,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  } = useValidatedForm(
    {
      fullName: "",
      email: "",
      phoneNumber: "",
      studentId: "",
      instituteCode: "",
      password: "",
      confirmPassword: "",
      termsAccepted: false,
    },
    (data) => validateForm(studentRegisterSchema, data),
    async (validData) => {
      // Here you would make an API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      console.log("Registration successful:", validData);
    },
  );

  return (
    <Form onSubmit={handleSubmit}>
      {submitError && <Alert variant="danger">{submitError}</Alert>}
      {submitSuccess && (
        <Alert variant="success">Registration successful!</Alert>
      )}

      <Form.Group className="mb-3">
        <Form.Label>Full Name</Form.Label>
        <Form.Control
          name="fullName"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          isInvalid={touched.fullName && !!errors.fullName}
        />
        {touched.fullName && errors.fullName && (
          <Form.Control.Feedback type="invalid">
            {errors.fullName}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Email</Form.Label>
        <Form.Control
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          isInvalid={touched.email && !!errors.email}
        />
        {touched.email && errors.email && (
          <Form.Control.Feedback type="invalid">
            {errors.email}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Phone Number</Form.Label>
        <Form.Control
          name="phoneNumber"
          value={values.phoneNumber}
          onChange={handleChange}
          onBlur={handleBlur}
          isInvalid={touched.phoneNumber && !!errors.phoneNumber}
        />
        {touched.phoneNumber && errors.phoneNumber && (
          <Form.Control.Feedback type="invalid">
            {errors.phoneNumber}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Password</Form.Label>
        <Form.Control
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          isInvalid={touched.password && !!errors.password}
        />
        {touched.password && errors.password && (
          <Form.Control.Feedback type="invalid">
            {errors.password}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Confirm Password</Form.Label>
        <Form.Control
          name="confirmPassword"
          type="password"
          value={values.confirmPassword}
          onChange={handleChange}
          onBlur={handleBlur}
          isInvalid={touched.confirmPassword && !!errors.confirmPassword}
        />
        {touched.confirmPassword && errors.confirmPassword && (
          <Form.Control.Feedback type="invalid">
            {errors.confirmPassword}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Check
          name="termsAccepted"
          type="checkbox"
          label="I accept terms and conditions"
          checked={values.termsAccepted}
          onChange={handleChange}
          isInvalid={touched.termsAccepted && !!errors.termsAccepted}
        />
        {touched.termsAccepted && errors.termsAccepted && (
          <div className="text-danger text-sm">{errors.termsAccepted}</div>
        )}
      </Form.Group>

      <div className="d-flex gap-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Registering..." : "Register"}
        </Button>
        <Button variant="secondary" onClick={resetForm} disabled={isSubmitting}>
          Reset
        </Button>
      </div>
    </Form>
  );
}
```

### Example 3: Creating Custom Validation Schema

```javascript
import { z } from "zod";

// Custom schema for scholarship application with complex validation
export const advancedScholarshipSchema = z
  .object({
    schemeId: z.string().min(1, "Scheme is required"),

    // Income validation with nested logic
    income: z
      .string()
      .transform(Number)
      .refine((income) => income > 0, "Income must be positive")
      .refine((income) => income <= 1000000, "Income cannot exceed ₹10,00,000"),

    // Caste-specific validation
    caste: z.enum(["General", "OBC", "SC", "ST", "EWS"]),

    // Documents validation with specific requirements
    documents: z.array(z.string()).min(3, "At least 3 documents required"),

    // Email with custom domain validation
    email: z
      .string()
      .email("Invalid email")
      .refine(
        (email) => !email.endsWith(".temp"),
        "Temporary emails not allowed",
      ),

    // Phone with conditional validation
    phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone number"),

    // Optional field that becomes required under condition
    parentName: z.string().optional(),

    // Field with custom error messages
    address: z
      .string()
      .min(10, "Address must be detailed (at least 10 characters)")
      .max(200, "Address is too long"),
  })
  .refine(
    (data) => {
      // Custom validation: If income < 200000, SC/ST students only
      if (data.income < 200000 && !["SC", "ST"].includes(data.caste)) {
        return false;
      }
      return true;
    },
    {
      message: "Low income scheme is only for SC/ST students",
      path: ["income"],
    },
  );
```

### Example 4: Async Validation

```javascript
import { z } from "zod";
import { validateFormAsync } from "../../utils/validationSchemas";

// Schema with async validation (e.g., check if email already exists)
export const emailAvailabilitySchema = z.object({
  email: z
    .string()
    .email("Invalid email")
    .refine(async (email) => {
      // Simulate API call to check email availability
      const response = await fetch("/api/check-email", {
        method: "POST",
        body: JSON.stringify({ email }),
      });
      const data = await response.json();
      return data.available;
    }, "Email already registered"),

  username: z
    .string()
    .min(3)
    .refine(async (username) => {
      // Check username availability
      const response = await fetch("/api/check-username", {
        method: "POST",
        body: JSON.stringify({ username }),
      });
      const data = await response.json();
      return data.available;
    }, "Username already taken"),
});

// Usage:
async function handleAsyncValidation() {
  const validation = await validateFormAsync(emailAvailabilitySchema, {
    email: "user@example.com",
    username: "myusername",
  });

  if (!validation.success) {
    console.log("Validation errors:", validation.errors);
  }
}
```

### Example 5: Conditional Field Validation

```javascript
import { z } from "zod";

export const conditionalApplicationSchema = z
  .object({
    applicationType: z.enum(["direct", "institute_recommended"]),

    // Direct application fields
    studentEmail: z.string().optional(),
    studentPhone: z.string().optional(),

    // Institute recommended fields
    instituteCode: z.string().optional(),
    principalName: z.string().optional(),

    // Conditional validation based on application type
  })
  .refine(
    (data) => {
      if (data.applicationType === "direct") {
        return !!data.studentEmail && !!data.studentPhone;
      }
      return !!data.instituteCode && !!data.principalName;
    },
    {
      message:
        "Please fill in all required fields for selected application type",
      path: ["applicationType"],
    },
  );
```

## Testing Your Validations

```javascript
import { validateForm, studentLoginSchema } from "./utils/validationSchemas";

// Test valid data
const validData = {
  studentId: "STU12345",
  password: "SecurePass123",
};

const result = validateForm(studentLoginSchema, validData);
console.log("Valid?", result.success); // true
console.log("Data:", result.data);

// Test invalid data
const invalidData = {
  studentId: "STU",
  password: "123",
};

const result2 = validateForm(studentLoginSchema, invalidData);
console.log("Valid?", result2.success); // false
console.log("Errors:", result2.errors);
// { studentId: 'Student ID must be at least 5 characters', password: '...' }
```

## Best Practices

1. **Always validate on submit** - Don't rely on just client-side validation
2. **Show errors only when touched** - Better UX with field blur
3. **Clear errors as user types** - Provide immediate feedback
4. **Use loading states** - Show that submission is in progress
5. **Provide helpful messages** - Be specific about what's wrong
6. **Test edge cases** - Validate with various inputs

## Common Patterns

### Pattern 1: Email Confirmation

```javascript
.refine((data) => data.email === data.confirmEmail, {
  message: 'Emails do not match',
  path: ['confirmEmail'],
})
```

### Pattern 2: Age Validation

```javascript
age: z.string()
  .transform(Number)
  .refine((age) => age >= 18 && age <= 65, "Age must be between 18 and 65");
```

### Pattern 3: Phone Number Validation

```javascript
phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number");
```

### Pattern 4: Password Strength

```javascript
password: z.string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Must contain uppercase letter")
  .regex(/[a-z]/, "Must contain lowercase letter")
  .regex(/\d/, "Must contain number")
  .regex(/[@$!%*?&]/, "Must contain special character");
```

---

**Happy validating! 🚀**

For more examples, check the example components in `src/components/forms/`
