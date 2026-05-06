import { useState } from "react";

/**
 * Custom hook for managing form state with Zod validation
 * @param {Object} initialValues - Initial form values
 * @param {Function} validateFn - Validation function (should return { success, data, errors })
 * @param {Function} onSubmit - Callback on successful validation
 * @returns {Object} Form state and handlers
 */
export const useValidatedForm = (initialValues, validateFn, onSubmit) => {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const finalValue = type === "checkbox" ? checked : value;

    setValues((prev) => ({
      ...prev,
      [name]: finalValue,
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setSubmitSuccess(false);

    try {
      // Validate form
      const validation = validateFn(values);

      if (!validation.success) {
        setErrors(validation.errors);
        setIsSubmitting(false);
        return;
      }

      // Call submit callback
      await onSubmit(validation.data);
      setSubmitSuccess(true);
      setErrors({});
      setValues(initialValues);
      setTouched({});
    } catch (error) {
      setSubmitError(
        error.message || "An error occurred while submitting the form",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setSubmitError("");
    setSubmitSuccess(false);
  };

  const setFieldValue = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const setFieldError = (name, error) => {
    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));
  };

  return {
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
    setFieldValue,
    setFieldError,
  };
};

/**
 * Hook for field-level validation
 * @param {Object} schema - Zod schema
 * @param {any} value - Field value
 * @returns {Object} { isValid, error }
 */
export const useFieldValidation = (schema, value) => {
  const [isValid, setIsValid] = useState(true);
  const [error, setError] = useState("");

  const validate = (val) => {
    try {
      schema.parse(val);
      setIsValid(true);
      setError("");
    } catch (err) {
      if (err.errors && err.errors.length > 0) {
        setIsValid(false);
        setError(err.errors[0].message);
      }
    }
  };

  return { isValid, error, validate };
};

/**
 * Utility to format validation errors for display
 * @param {Object} errors - Errors object from Zod validation
 * @returns {string} Formatted error message
 */
export const formatValidationErrors = (errors) => {
  if (!errors || Object.keys(errors).length === 0) return "";

  const errorMessages = Object.entries(errors)
    .map(([field, message]) => `${field}: ${message}`)
    .join("; ");

  return errorMessages;
};

/**
 * Utility to check if form has errors
 * @param {Object} errors - Errors object
 * @returns {boolean}
 */
export const hasErrors = (errors) => {
  return errors && Object.keys(errors).length > 0;
};

/**
 * Utility to get field error message
 * @param {Object} errors - Errors object
 * @param {string} fieldName - Field name
 * @returns {string} Error message or empty string
 */
export const getFieldError = (errors, fieldName) => {
  return errors?.[fieldName] || "";
};

/**
 * Utility to check if field has been touched
 * @param {Object} touched - Touched object
 * @param {string} fieldName - Field name
 * @returns {boolean}
 */
export const isFieldTouched = (touched, fieldName) => {
  return touched?.[fieldName] || false;
};

/**
 * Utility to show error only if field is touched
 * @param {Object} touched - Touched object
 * @param {Object} errors - Errors object
 * @param {string} fieldName - Field name
 * @returns {string} Error message or empty string
 */
export const getDisplayError = (touched, errors, fieldName) => {
  if (isFieldTouched(touched, fieldName)) {
    return getFieldError(errors, fieldName);
  }
  return "";
};
