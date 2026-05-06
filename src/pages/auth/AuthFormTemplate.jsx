import { Link } from "react-router-dom";
import { Form, Button } from "react-bootstrap";

function AuthFormTemplate({
  title,
  subtitle,
  fields,
  cta,
  submitTo,
  footerLinkText,
  footerLinkTo,
  illustration,
  gradientStart,
  gradientEnd,
}) {
  const roleColors = {
    student: { start: "#EF4B7D", end: "#F08C9E" },
    institute: { start: "#B24BC3", end: "#D081D9" },
    state: { start: "#5B6AEE", end: "#8B9BF5" },
    ministry: { start: "#F97316", end: "#FCA962" },
  };

  // Determine role from title
  let bgGradient = "from-[#EF4B7D] to-[#F08C9E]";
  if (title.includes("Institute")) bgGradient = "from-[#B24BC3] to-[#D081D9]";
  else if (title.includes("State")) bgGradient = "from-[#5B6AEE] to-[#8B9BF5]";
  else if (title.includes("Ministry"))
    bgGradient = "from-[#F97316] to-[#FCA962]";

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-4xl">
        {/* Logo Section */}
        <div className="flex justify-center mb-8">
          <img
            src="/nsp-logo (1).svg"
            alt="NSP Logo"
            className="h-12 md:h-16 object-contain"
          />
        </div>

        {/* Main Card with Two Columns */}
        <div className="rounded-3xl shadow-2xl overflow-hidden bg-white grid grid-cols-1 md:grid-cols-2">
          {/* Left Side - Illustration */}
          <div
            className={`hidden md:flex bg-gradient-to-br ${bgGradient} p-8 flex-col items-center justify-center min-h-96`}
          >
            <div className="text-center">
              {illustration ? (
                <div className="text-7xl mb-4">{illustration}</div>
              ) : (
                <div className="text-6xl mb-4">👤</div>
              )}
              <h2 className="text-white text-2xl font-bold">{title}</h2>
              <p className="text-white/80 mt-2 text-sm">{subtitle}</p>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="p-6 md:p-8 flex flex-col justify-center">
            <div className="md:hidden mb-6 text-center">
              <h1 className="text-2xl font-extrabold text-slate-800">
                {title}
              </h1>
              <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
            </div>

            <Form className="space-y-4">
              {fields.map((field, index) =>
                field.type === "select" ? (
                  <div key={index}>
                    <Form.Select className="rounded-lg border-slate-300">
                      <option>{field.placeholder}</option>
                      {(field.options || []).map((opt) => (
                        <option key={opt}>{opt}</option>
                      ))}
                    </Form.Select>
                  </div>
                ) : (
                  <div key={index}>
                    <Form.Control
                      type={field.type || "text"}
                      placeholder={field.placeholder}
                      className="rounded-lg border-slate-300 py-2.5"
                    />
                  </div>
                ),
              )}
              <Link to={submitTo} className="block pt-2">
                <Button
                  className={`w-full py-2.5 font-semibold rounded-lg bg-gradient-to-r ${bgGradient} border-0`}
                >
                  {cta}
                </Button>
              </Link>
            </Form>

            {footerLinkTo && (
              <p className="mt-6 text-sm text-slate-600 text-center">
                {footerLinkText}{" "}
                <Link
                  to={footerLinkTo}
                  className="font-semibold bg-gradient-to-r from-[#EF4B7D] via-[#B24BC3] to-[#5B6AEE] bg-clip-text text-transparent"
                >
                  Continue
                </Link>
              </p>
            )}
          </div>
        </div>

        {/* Footer Links */}
        <div className="mt-6 text-center text-sm text-slate-600">
          <Link
            to="/auth/login"
            className="text-slate-700 hover:text-[#5B6AEE] font-semibold"
          >
            ← Back to Role Selection
          </Link>
        </div>
      </div>
    </div>
  );
}

export default AuthFormTemplate;
