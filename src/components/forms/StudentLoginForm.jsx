import { useState } from "react";
import { Form, Button } from "react-bootstrap";
import { validateForm } from "../../utils/validationSchemas";
import { studentLoginSchema } from "../../utils/validationSchemas";

function StudentLoginForm({ onSubmit, submitTo }) {
  const [formData, setFormData] = useState({
    studentId: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Validate form using Zod
    const validation = validateForm(studentLoginSchema, formData);

    if (!validation.success) {
      setErrors(validation.errors);
      setIsLoading(false);
      return;
    }

    // If validation passes, proceed with submission
    console.log("Form is valid:", validation.data);
    // Here you would typically make an API call
    // For now, we'll just navigate
    setTimeout(() => {
      window.location.href = submitTo;
      setIsLoading(false);
    }, 500);
  };

  return (
    <Form onSubmit={handleSubmit} noValidate>
      <Form.Group className="mb-4">
        <Form.Label className="font-semibold text-slate-800 mb-2">
          Student ID / Email
        </Form.Label>
        <Form.Control
          type="text"
          name="studentId"
          placeholder="Enter your Student ID or Email"
          value={formData.studentId}
          onChange={handleChange}
          className={`rounded-lg border-slate-300 py-2.5 ${
            errors.studentId ? "border-red-500" : ""
          }`}
          isInvalid={!!errors.studentId}
        />
        {errors.studentId && (
          <Form.Control.Feedback
            type="invalid"
            className="d-block text-sm mt-1"
          >
            {errors.studentId}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Form.Group className="mb-4">
        <Form.Label className="font-semibold text-slate-800 mb-2">
          Password
        </Form.Label>
        <Form.Control
          type="password"
          name="password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={handleChange}
          className={`rounded-lg border-slate-300 py-2.5 ${
            errors.password ? "border-red-500" : ""
          }`}
          isInvalid={!!errors.password}
        />
        {errors.password && (
          <Form.Control.Feedback
            type="invalid"
            className="d-block text-sm mt-1"
          >
            {errors.password}
          </Form.Control.Feedback>
        )}
      </Form.Group>

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full py-2.5 font-semibold rounded-lg bg-gradient-to-r from-[#EF4B7D] via-[#B24BC3] to-[#5B6AEE] border-0"
        size="lg"
      >
        {isLoading ? "Logging in..." : "Login as Student"}
      </Button>
    </Form>
  );
}

export default StudentLoginForm;
