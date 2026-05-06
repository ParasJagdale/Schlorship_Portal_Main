# Zod Validation Setup Guide

## Overview

Zod has been integrated into the National Scholarship Portal for comprehensive form validation. Zod is a TypeScript-first schema validation library with static type inference.

## Installation

Zod has already been installed via npm:

```bash
npm install zod
```

## File Structure

### Validation Schemas

- **Location**: `src/utils/validationSchemas.js`
- Contains all validation schemas for the application
- Pre-configured schemas for common forms

### Form Components with Validation Examples

- **StudentLoginForm**: `src/components/forms/StudentLoginForm.jsx`
- **ContactFormComponent**: `src/components/forms/ContactFormComponent.jsx`

## Available Validation Schemas

### 1. **studentLoginSchema**

Validates student login credentials

```javascript
{
  studentId: string (min 5 chars)
  password: string (min 6 chars)
}
```

### 2. **instituteLoginSchema**

Validates institute login credentials

```javascript
{
  instituteCode: string (min 4 chars)
  password: string (min 6 chars)
}
```

### 3. **stateOfficerLoginSchema**

Validates state officer login credentials

```javascript
{
  email: valid email
  password: string (min 6 chars)
}
```

### 4. **ministryAdminLoginSchema**

Validates ministry admin login credentials

```javascript
{
  username: string (min 4 chars)
  password: string (min 8 chars)
}
```

### 5. **studentRegisterSchema**

Validates complete student registration

```javascript
{
  fullName: string (3-50 chars)
  email: valid email
  phoneNumber: valid Indian phone (10 digits)
  studentId: string (min 5 chars)
  instituteCode: string
  password: string (min 8 chars with uppercase, lowercase, number)
  confirmPassword: must match password
  termsAccepted: must be true
}
```

### 6. **instituteRegisterSchema**

Validates institute registration

```javascript
{
  instituteName: string (min 3 chars)
  instituteCode: string (min 4 chars)
  email: valid email
  phoneNumber: 10-digit number
  address: string (min 10 chars)
  state: string
  password: string (min 8 chars with uppercase, lowercase, number)
  confirmPassword: must match password
}
```

### 7. **scholarshipApplicationSchema**

Validates scholarship application form

```javascript
{
  schemeId: string
  fatherName: string (min 3 chars)
  motherName: string (min 3 chars)
  income: valid number
  caste: enum ['General', 'OBC', 'SC', 'ST', 'EWS']
  bankAccountNumber: string (min 10 digits)
  ifscCode: valid IFSC code
  documents: array of strings (min 1)
}
```

### 8. **contactFormSchema**

Validates contact form submissions

```javascript
{
  fullName: string (min 3 chars)
  email: valid email
  phoneNumber: valid Indian phone (10 digits)
  queryCategory: string
  message: string (10-1000 chars)
}
```

### 9. **profileUpdateSchema**

Validates profile update information

```javascript
{
  fullName: string (min 3 chars)
  email: valid email
  phoneNumber: valid Indian phone
  address: string (min 10 chars)
}
```

## Validation Utility Functions

### validateForm(schema, data)

Synchronous validation function

```javascript
import {
  validateForm,
  studentLoginSchema,
} from "../../utils/validationSchemas";

const validation = validateForm(studentLoginSchema, formData);

if (validation.success) {
  console.log("Valid data:", validation.data);
} else {
  console.log("Errors:", validation.errors);
  // errors = { fieldName: 'error message', ... }
}
```

### validateFormAsync(schema, data)

Asynchronous validation function (for async validators)

```javascript
import {
  validateFormAsync,
  studentRegisterSchema,
} from "../../utils/validationSchemas";

const validation = await validateFormAsync(studentRegisterSchema, formData);
```

## Usage Examples

### Example 1: Using Zod in a Login Form

```javascript
import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import {
  validateForm,
  studentLoginSchema,
} from "../../utils/validationSchemas";

function LoginForm() {
  const [formData, setFormData] = useState({ studentId: "", password: "" });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validateForm(studentLoginSchema, formData);

    if (!validation.success) {
      setErrors(validation.errors);
      return;
    }

    // Process valid data
    console.log("Valid data:", validation.data);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Form.Group>
        <Form.Control
          name="studentId"
          value={formData.studentId}
          onChange={handleChange}
          isInvalid={!!errors.studentId}
        />
        {errors.studentId && (
          <div className="text-danger">{errors.studentId}</div>
        )}
      </Form.Group>

      <Form.Group>
        <Form.Control
          name="password"
          type="password"
          value={formData.password}
          onChange={handleChange}
          isInvalid={!!errors.password}
        />
        {errors.password && (
          <div className="text-danger">{errors.password}</div>
        )}
      </Form.Group>

      <Button type="submit">Login</Button>
    </Form>
  );
}
```

### Example 2: Creating Custom Validation Schema

```javascript
import { z } from "zod";

// Create a custom schema for a specific form
export const customFormSchema = z.object({
  fieldName: z
    .string()
    .min(1, "Field name is required")
    .min(5, "Must be at least 5 characters")
    .max(100, "Cannot exceed 100 characters"),
  email: z.string().email("Invalid email address"),
  age: z
    .string()
    .regex(/^\d+$/, "Must be a number")
    .transform(Number)
    .refine((age) => age >= 18, "Must be at least 18 years old"),
});
```

### Example 3: Conditional Validation

```javascript
export const conditionalSchema = z
  .object({
    applicationType: z.enum(["personal", "business"]),
    personalId: z.string().optional(),
    businessId: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.applicationType === "personal") return !!data.personalId;
      if (data.applicationType === "business") return !!data.businessId;
      return false;
    },
    {
      message: "Please provide required ID for selected type",
      path: ["personalId"],
    },
  );
```

## Best Practices

1. **Always validate user input** - Use validation schemas for all forms
2. **Clear error messages** - Provide helpful, specific error messages
3. **Real-time validation** - Clear errors as user corrects them
4. **Type safety** - Leverage TypeScript types from Zod schemas
5. **Reusable schemas** - Keep schemas in a centralized location
6. **Loading states** - Show feedback during form submission
7. **Async validation** - Use async validation for backend checks (e.g., email uniqueness)

## Error Handling

Errors returned from Zod validation are formatted as:

```javascript
{
  fieldName: 'error message',
  anotherField: 'another error message'
}
```

Display errors in UI:

```javascript
{
  errors.fieldName && (
    <div className="text-danger text-sm">{errors.fieldName}</div>
  );
}
```

## Integration with Existing Forms

To add Zod validation to existing forms:

1. Import the appropriate schema from `validationSchemas.js`
2. Use the `validateForm()` utility function
3. Display errors in the UI
4. Clear errors as user types

## Testing Validation

You can test validation schemas in the browser console:

```javascript
import { studentLoginSchema, validateForm } from "./validationSchemas.js";

const testData = { studentId: "STU123", password: "Pass123" };
const result = validateForm(studentLoginSchema, testData);
console.log(result);
```

## Adding New Schemas

To add a new validation schema:

1. Open `src/utils/validationSchemas.js`
2. Create a new schema using `z.object()`
3. Export the schema
4. Use it in your form components

Example:

```javascript
export const myNewSchema = z.object({
  field1: z.string().min(1, "Field 1 is required"),
  field2: z.number().min(0, "Must be positive"),
});
```

## Performance Tips

- Schemas are created once and reused - no performance overhead
- Validation is synchronous by default (very fast)
- Use async validation only when necessary (API calls, etc.)
- Memoize schema instances if used in components

## Documentation Links

- [Zod Official Documentation](https://zod.dev)
- [Zod GitHub Repository](https://github.com/colinhacks/zod)

## Support

For issues or questions about Zod validation, refer to the official Zod documentation or create an issue in the project repository.
