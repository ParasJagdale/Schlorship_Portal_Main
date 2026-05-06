import AuthFormTemplate from "./AuthFormTemplate";

function StudentLoginPage() {
  return (
    <AuthFormTemplate
      title="Student Login"
      subtitle="Sign in to apply and track scholarships"
      fields={[
        { placeholder: "Student ID / Email" },
        { placeholder: "Password", type: "password" },
      ]}
      cta="Login as Student"
      submitTo="/student/dashboard"
      footerLinkText="New student?"
      footerLinkTo="/auth/student-register"
      illustration="🎓"
    />
  );
}

export default StudentLoginPage;
