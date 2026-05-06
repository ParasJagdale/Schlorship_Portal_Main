import { useState } from "react";
import { Form, Button, Alert } from "react-bootstrap";
import { validateForm, contactFormSchema } from "../../utils/validationSchemas";

function ContactFormComponent() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    queryCategory: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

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
    setSubmitSuccess(false);

    // Validate form using Zod
    const validation = validateForm(contactFormSchema, formData);

    if (!validation.success) {
      setErrors(validation.errors);
      setIsLoading(false);
      return;
    }

    // If validation passes, simulate submission
    console.log("Form is valid:", validation.data);

    setTimeout(() => {
      setSubmitSuccess(true);
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        queryCategory: "",
        message: "",
      });
      setIsLoading(false);

      // Hide success message after 3 seconds
      setTimeout(() => setSubmitSuccess(false), 3000);
    }, 500);
  };

  return (
    <>
      {submitSuccess && (
        <Alert variant="success" className="mb-4 rounded-lg">
          Thank you! Your message has been sent successfully. We'll get back to
          you shortly.
        </Alert>
      )}

      <Form onSubmit={handleSubmit} noValidate>
        <Form.Group className="mb-4">
          <Form.Label className="font-semibold text-slate-800 mb-2">
            Full Name
          </Form.Label>
          <Form.Control
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            className={`rounded-lg border-slate-300 py-2.5 ${
              errors.fullName ? "border-red-500" : ""
            }`}
            isInvalid={!!errors.fullName}
          />
          {errors.fullName && (
            <Form.Control.Feedback
              type="invalid"
              className="d-block text-sm mt-1"
            >
              {errors.fullName}
            </Form.Control.Feedback>
          )}
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="font-semibold text-slate-800 mb-2">
            Email
          </Form.Label>
          <Form.Control
            type="email"
            name="email"
            placeholder="your.email@example.com"
            value={formData.email}
            onChange={handleChange}
            className={`rounded-lg border-slate-300 py-2.5 ${
              errors.email ? "border-red-500" : ""
            }`}
            isInvalid={!!errors.email}
          />
          {errors.email && (
            <Form.Control.Feedback
              type="invalid"
              className="d-block text-sm mt-1"
            >
              {errors.email}
            </Form.Control.Feedback>
          )}
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="font-semibold text-slate-800 mb-2">
            Mobile Number
          </Form.Label>
          <Form.Control
            type="text"
            name="phoneNumber"
            placeholder="Enter your 10-digit mobile number"
            value={formData.phoneNumber}
            onChange={handleChange}
            className={`rounded-lg border-slate-300 py-2.5 ${
              errors.phoneNumber ? "border-red-500" : ""
            }`}
            isInvalid={!!errors.phoneNumber}
          />
          {errors.phoneNumber && (
            <Form.Control.Feedback
              type="invalid"
              className="d-block text-sm mt-1"
            >
              {errors.phoneNumber}
            </Form.Control.Feedback>
          )}
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="font-semibold text-slate-800 mb-2">
            Query Category
          </Form.Label>
          <Form.Select
            name="queryCategory"
            value={formData.queryCategory}
            onChange={handleChange}
            className={`rounded-lg border-slate-300 py-2.5 ${
              errors.queryCategory ? "border-red-500" : ""
            }`}
          >
            <option value="">Select query category</option>
            <option value="scholarship_info">
              Scholarship Scheme Information
            </option>
            <option value="application_status">Application Status</option>
            <option value="document_issue">Document Upload Issue</option>
            <option value="login_problem">Account/Login Problem</option>
            <option value="verification">Verification Status</option>
            <option value="general">General Inquiry</option>
            <option value="other">Other</option>
          </Form.Select>
          {errors.queryCategory && (
            <Form.Control.Feedback
              type="invalid"
              className="d-block text-sm mt-1"
            >
              {errors.queryCategory}
            </Form.Control.Feedback>
          )}
        </Form.Group>

        <Form.Group className="mb-4">
          <Form.Label className="font-semibold text-slate-800 mb-2">
            Message
          </Form.Label>
          <Form.Control
            as="textarea"
            rows={5}
            name="message"
            placeholder="Describe your query or issue in detail..."
            value={formData.message}
            onChange={handleChange}
            className={`rounded-lg border-slate-300 ${
              errors.message ? "border-red-500" : ""
            }`}
            isInvalid={!!errors.message}
          />
          <small className="text-slate-500">
            {formData.message.length}/1000 characters
          </small>
          {errors.message && (
            <Form.Control.Feedback
              type="invalid"
              className="d-block text-sm mt-1"
            >
              {errors.message}
            </Form.Control.Feedback>
          )}
        </Form.Group>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 font-semibold rounded-lg bg-gradient-to-r from-[#EF4B7D] via-[#B24BC3] to-[#5B6AEE] border-0"
          size="lg"
        >
          {isLoading ? "Sending..." : "Submit Message"}
        </Button>
      </Form>
    </>
  );
}

export default ContactFormComponent;
