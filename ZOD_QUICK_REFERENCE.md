# 🚀 Zod Validation Quick Reference

## Installation Status: ✅ COMPLETE

**Zod v4.4.3** is installed and ready to use!

## Files Created

| File                                            | Purpose                               |
| ----------------------------------------------- | ------------------------------------- |
| `src/utils/validationSchemas.js`                | All validation schemas                |
| `src/utils/formHooks.js`                        | Custom React hooks for forms          |
| `src/components/forms/StudentLoginForm.jsx`     | Example: Login form with validation   |
| `src/components/forms/ContactFormComponent.jsx` | Example: Contact form with validation |
| `ZOD_VALIDATION_GUIDE.md`                       | Complete documentation                |
| `ZOD_IMPLEMENTATION_SUMMARY.md`                 | Implementation overview               |
| `ZOD_EXAMPLES.md`                               | Advanced examples                     |

## Quick Commands

```bash
# Install Zod (already done)
npm install zod

# Start development server
npm run dev

# Build for production
npm build
```

## Most Common Use Cases

### 1. Validate Login Form

```javascript
import {
  validateForm,
  studentLoginSchema,
} from "../../utils/validationSchemas";

const validation = validateForm(studentLoginSchema, {
  studentId: "STU001",
  password: "Pass123",
});

if (validation.success) {
  // Form is valid
} else {
  // Show errors: validation.errors
}
```

### 2. Validate Contact Form

```javascript
import { validateForm, contactFormSchema } from "../../utils/validationSchemas";

const validation = validateForm(contactFormSchema, formData);
```

### 3. Validate Registration

```javascript
import {
  validateForm,
  studentRegisterSchema,
} from "../../utils/validationSchemas";

const validation = validateForm(studentRegisterSchema, formData);
```

### 4. Use Custom Hook

```javascript
import { useValidatedForm } from "../../utils/formHooks";
import {
  validateForm,
  studentLoginSchema,
} from "../../utils/validationSchemas";

const { values, errors, handleChange, handleSubmit, isSubmitting } =
  useValidatedForm(
    { studentId: "", password: "" },
    (data) => validateForm(studentLoginSchema, data),
    (validData) => handleSubmit(validData),
  );
```

## Available Schemas

| Schema                         | File                 | Fields                        |
| ------------------------------ | -------------------- | ----------------------------- |
| `studentLoginSchema`           | validationSchemas.js | studentId, password           |
| `instituteLoginSchema`         | validationSchemas.js | instituteCode, password       |
| `stateOfficerLoginSchema`      | validationSchemas.js | email, password               |
| `ministryAdminLoginSchema`     | validationSchemas.js | username, password            |
| `studentRegisterSchema`        | validationSchemas.js | fullName, email, phone, ...   |
| `instituteRegisterSchema`      | validationSchemas.js | instituteName, email, ...     |
| `scholarshipApplicationSchema` | validationSchemas.js | schemeId, income, caste, ...  |
| `contactFormSchema`            | validationSchemas.js | fullName, email, message, ... |
| `profileUpdateSchema`          | validationSchemas.js | fullName, email, phone, ...   |

## Validation Error Format

```javascript
{
  fieldName: 'Error message for this field',
  anotherField: 'Error message for another field'
}
```

## Display Error Example

```jsx
{
  errors.studentId && (
    <div className="text-danger text-sm">{errors.studentId}</div>
  );
}
```

## Custom Hook Benefits

✅ Automatic state management
✅ Error handling
✅ Touch tracking (show errors only after blur)
✅ Submit loading state
✅ Success/failure feedback
✅ Form reset functionality

## Validation Rules Reference

| Rule        | Example                                             |
| ----------- | --------------------------------------------------- |
| Required    | `z.string().min(1, 'Field is required')`            |
| Email       | `z.string().email('Invalid email')`                 |
| Min Length  | `z.string().min(5, 'At least 5 characters')`        |
| Max Length  | `z.string().max(50, 'Max 50 characters')`           |
| Phone       | `z.string().regex(/^[6-9]\d{9}$/, 'Invalid phone')` |
| Number      | `z.number().min(0, 'Must be positive')`             |
| Enum        | `z.enum(['OPT1', 'OPT2'])`                          |
| Array       | `z.array(z.string()).min(1, 'Select at least one')` |
| Custom      | `.refine((val) => condition, 'Error message')`      |
| Cross-field | `.refine((obj) => obj.a === obj.b, 'Error')`        |

## Common Validation Patterns

### Email Validation

```javascript
email: z.string().min(1).email("Invalid email");
```

### Phone Number (India)

```javascript
phoneNumber: z.string().regex(/^[6-9]\d{9}$/, "Invalid phone");
```

### IFSC Code

```javascript
ifscCode: z.string().regex(/^[A-Z0-9]{11}$/, "Invalid IFSC");
```

### Bank Account

```javascript
bankAccount: z.string().min(10, "Invalid account number");
```

### Password Strength

```javascript
password: z.string()
  .min(8, "At least 8 characters")
  .regex(/[A-Z]/, "Include uppercase")
  .regex(/[a-z]/, "Include lowercase")
  .regex(/\d/, "Include number");
```

### Password Confirmation

```javascript
.refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
})
```

## Error Messages by Schema

### Student Login Errors

- `studentId`: 'Student ID is required' or 'Must be at least 5 characters'
- `password`: 'Password is required' or 'Must be at least 6 characters'

### Student Registration Errors

- `fullName`: 'Required' or 'Must be 3-50 characters'
- `email`: 'Required' or 'Invalid email address'
- `phoneNumber`: 'Invalid Indian phone number'
- `password`: 'Must include uppercase, lowercase, and number'
- `termsAccepted`: 'You must accept terms and conditions'

### Contact Form Errors

- `message`: 'Required' or 'Must be 10-1000 characters'
- `queryCategory`: 'Please select a category'

## Testing Validation

Open browser console and test:

```javascript
// Import at runtime (in browser console)
import {
  validateForm,
  studentLoginSchema,
} from "./src/utils/validationSchemas.js";

// Test valid
validateForm(studentLoginSchema, {
  studentId: "STU12345",
  password: "Pass123",
});

// Test invalid
validateForm(studentLoginSchema, {
  studentId: "ST",
  password: "12",
});
```

## Documentation Files

| File                            | Content                                   |
| ------------------------------- | ----------------------------------------- |
| `ZOD_VALIDATION_GUIDE.md`       | Complete guide with all schemas explained |
| `ZOD_IMPLEMENTATION_SUMMARY.md` | Overview of what was implemented          |
| `ZOD_EXAMPLES.md`               | 5+ complete working examples              |
| This file                       | Quick reference and cheat sheet           |

## Next Steps

1. ✅ Review example components in `src/components/forms/`
2. ✅ Copy patterns to your forms
3. ✅ Customize schemas as needed
4. ✅ Test with real data
5. ✅ Integrate into your app

## Quick Tips

💡 **Always clear errors as user types** - Better UX
💡 **Show errors only when field is touched** - Less annoying
💡 **Use loading states** - Show submission progress
💡 **Provide specific error messages** - Help users fix issues
💡 **Test with edge cases** - Validation is critical
💡 **Keep schemas centralized** - Easy to maintain

## Support

- 📚 Full guide: `ZOD_VALIDATION_GUIDE.md`
- 💻 Examples: `ZOD_EXAMPLES.md`
- 🎯 Summary: `ZOD_IMPLEMENTATION_SUMMARY.md`
- 🌐 Official: https://zod.dev

---

**You're all set! Start validating! 🎉**

Import schemas from `src/utils/validationSchemas.js` and use `validateForm()` in your components!
