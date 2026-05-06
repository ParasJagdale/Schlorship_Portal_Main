import { Accordion, Form, Button } from "react-bootstrap";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import SectionHeader from "../../components/common/SectionHeader";

function ContactPage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-r from-[#EF4B7D] via-[#B24BC3] to-[#5B6AEE] p-8 md:p-12 text-white shadow-soft">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">Contact Us</h1>
        <p className="text-lg md:text-base text-white/90 max-w-2xl">
          Have questions about scholarships or need assistance? Our dedicated
          support team is here to help you navigate the National Scholarship
          Portal.
        </p>
      </section>

      {/* Contact Information Cards */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#EF4B7D]/5 to-[#F08C9E]/5 p-6 shadow-soft">
          <div className="inline-block rounded-lg bg-gradient-to-r from-[#EF4B7D] to-[#F08C9E] p-3 mb-4">
            <Phone size={24} className="text-white" />
          </div>
          <h3 className="font-bold text-slate-800 mb-1">Student Helpdesk</h3>
          <p className="text-sm text-slate-600 mb-2">For scholarship queries</p>
          <p className="text-lg font-bold bg-gradient-to-r from-[#EF4B7D] to-[#F08C9E] bg-clip-text text-transparent">
            1800-100-001
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#B24BC3]/5 to-[#D081D9]/5 p-6 shadow-soft">
          <div className="inline-block rounded-lg bg-gradient-to-r from-[#B24BC3] to-[#D081D9] p-3 mb-4">
            <Phone size={24} className="text-white" />
          </div>
          <h3 className="font-bold text-slate-800 mb-1">Institute Support</h3>
          <p className="text-sm text-slate-600 mb-2">For verification issues</p>
          <p className="text-lg font-bold bg-gradient-to-r from-[#B24BC3] to-[#D081D9] bg-clip-text text-transparent">
            1800-100-002
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#5B6AEE]/5 to-[#8B9BF5]/5 p-6 shadow-soft">
          <div className="inline-block rounded-lg bg-gradient-to-r from-[#5B6AEE] to-[#8B9BF5] p-3 mb-4">
            <Mail size={24} className="text-white" />
          </div>
          <h3 className="font-bold text-slate-800 mb-1">Escalation Desk</h3>
          <p className="text-sm text-slate-600 mb-2">Priority support email</p>
          <p className="text-sm font-bold bg-gradient-to-r from-[#5B6AEE] to-[#8B9BF5] bg-clip-text text-transparent break-all">
            support@nsp.gov.in
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#F97316]/5 to-[#FCA962]/5 p-6 shadow-soft">
          <div className="inline-block rounded-lg bg-gradient-to-r from-[#F97316] to-[#FCA962] p-3 mb-4">
            <Clock size={24} className="text-white" />
          </div>
          <h3 className="font-bold text-slate-800 mb-1">Support Hours</h3>
          <p className="text-sm text-slate-600 mb-2">Monday to Saturday</p>
          <p className="text-lg font-bold bg-gradient-to-r from-[#F97316] to-[#FCA962] bg-clip-text text-transparent">
            10 AM - 6 PM
          </p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-soft">
        <h2 className="text-2xl font-bold text-slate-800 mb-2">
          Send us a Message
        </h2>
        <p className="text-slate-600 mb-6">
          Fill out the form below and our team will get back to you shortly.
        </p>

        <Form className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Form.Group>
            <Form.Label className="font-semibold text-slate-800 mb-2">
              Full Name
            </Form.Label>
            <Form.Control
              placeholder="Enter your full name"
              className="rounded-lg border-slate-300 py-2.5"
            />
          </Form.Group>

          <Form.Group>
            <Form.Label className="font-semibold text-slate-800 mb-2">
              Email
            </Form.Label>
            <Form.Control
              placeholder="your.email@example.com"
              type="email"
              className="rounded-lg border-slate-300 py-2.5"
            />
          </Form.Group>

          <Form.Group>
            <Form.Label className="font-semibold text-slate-800 mb-2">
              Mobile Number
            </Form.Label>
            <Form.Control
              placeholder="Enter your 10-digit mobile number"
              className="rounded-lg border-slate-300 py-2.5"
            />
          </Form.Group>

          <Form.Group>
            <Form.Label className="font-semibold text-slate-800 mb-2">
              Query Category
            </Form.Label>
            <Form.Select className="rounded-lg border-slate-300">
              <option>Select query category</option>
              <option>Scholarship Scheme Information</option>
              <option>Application Status</option>
              <option>Document Upload Issue</option>
              <option>Account/Login Problem</option>
              <option>Verification Status</option>
              <option>General Inquiry</option>
              <option>Other</option>
            </Form.Select>
          </Form.Group>

          <div className="md:col-span-2">
            <Form.Group>
              <Form.Label className="font-semibold text-slate-800 mb-2">
                Message
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={5}
                placeholder="Describe your query or issue in detail..."
                className="rounded-lg border-slate-300"
              />
            </Form.Group>
          </div>

          <Button
            className="md:col-span-2 py-2.5 font-semibold rounded-lg bg-gradient-to-r from-[#EF4B7D] via-[#B24BC3] to-[#5B6AEE] border-0"
            size="lg"
          >
            Submit Message (UI Demo)
          </Button>
        </Form>
      </section>

      {/* FAQ Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-soft">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Frequently Asked Questions
        </h2>
        <Accordion>
          <Accordion.Item eventKey="0">
            <Accordion.Header className="font-semibold">
              How do I apply for a scholarship?
            </Accordion.Header>
            <Accordion.Body>
              <p>To apply for a scholarship:</p>
              <ol className="list-decimal pl-5 mt-2 space-y-1">
                <li>Create a student account on National Scholarship Portal</li>
                <li>
                  Browse available scholarship schemes matching your eligibility
                </li>
                <li>
                  Submit the scholarship application form with required
                  documents
                </li>
                <li>Your institute will verify the application</li>
                <li>State nodal officer will perform final scrutiny</li>
                <li>Ministry will process the approval and disbursal</li>
              </ol>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="1">
            <Accordion.Header className="font-semibold">
              What documents are required for application?
            </Accordion.Header>
            <Accordion.Body>
              <p>Generally, you'll need to upload:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Valid student ID from your institute</li>
                <li>Income certificate (for income-based schemes)</li>
                <li>Caste certificate (if applicable)</li>
                <li>Domicile certificate</li>
                <li>Bank account details for disbursal</li>
                <li>Any additional documents specified by the scheme</li>
              </ul>
              <p className="mt-2 text-sm text-slate-600">
                Requirements may vary by scheme.
              </p>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="2">
            <Accordion.Header className="font-semibold">
              How long does the approval process take?
            </Accordion.Header>
            <Accordion.Body>
              <p>The typical timeline is:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>
                  <strong>Institute Verification:</strong> 3-5 working days
                </li>
                <li>
                  <strong>State Scrutiny:</strong> 5-10 working days
                </li>
                <li>
                  <strong>Ministry Approval:</strong> 7-15 working days
                </li>
                <li>
                  <strong>Disbursal:</strong> 5-7 working days after approval
                </li>
              </ul>
              <p className="mt-2 text-sm text-slate-600">
                You can track progress in real-time on your dashboard.
              </p>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="3">
            <Accordion.Header className="font-semibold">
              Can I apply for multiple scholarships?
            </Accordion.Header>
            <Accordion.Body>
              <p>
                Yes, you can apply for multiple scholarships if you meet the
                eligibility criteria for each scheme. However, the total amount
                of scholarships you receive may be limited based on government
                regulations and scheme rules. Check individual scheme guidelines
                for stacking restrictions.
              </p>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="4">
            <Accordion.Header className="font-semibold">
              What should I do if my application is rejected?
            </Accordion.Header>
            <Accordion.Body>
              <p>If your application is rejected:</p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>Check the rejection reason provided in your dashboard</li>
                <li>Contact the support team for clarification</li>
                <li>Correct any missing documents or information</li>
                <li>Apply for other schemes where you may be eligible</li>
                <li>
                  You may appeal through proper channels for eligible schemes
                </li>
              </ul>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="5">
            <Accordion.Header className="font-semibold">
              How do I reset my password?
            </Accordion.Header>
            <Accordion.Body>
              <p>To reset your password:</p>
              <ol className="list-decimal pl-5 mt-2 space-y-1">
                <li>Click on "Forgot Password" on the login page</li>
                <li>Enter your registered email or Student ID</li>
                <li>You'll receive a password reset link via email</li>
                <li>Click the link and create a new password</li>
                <li>Log in with your new credentials</li>
              </ol>
              <p className="mt-2 text-sm text-slate-600">
                If you don't receive the email, check your spam folder or
                contact support.
              </p>
            </Accordion.Body>
          </Accordion.Item>

          <Accordion.Item eventKey="6">
            <Accordion.Header className="font-semibold">
              Is this system connected to a backend?
            </Accordion.Header>
            <Accordion.Body>
              <p>
                This prototype is currently frontend-only for demonstration
                purposes. It showcases the UI/UX design and user workflows for a
                scholarship portal. The system is ready for backend integration
                and can be connected to actual government databases and payment
                systems for production deployment.
              </p>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>
      </section>

      {/* Address Section */}
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 shadow-soft">
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <div className="rounded-lg bg-gradient-to-r from-[#5B6AEE] to-[#8B9BF5] p-4">
              <MapPin size={24} className="text-white" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-800 mb-2">
              Our Office
            </h3>
            <p className="text-slate-600">
              <strong>Ministry of Education</strong>
              <br />
              Government of India
              <br />
              New Delhi
              <br />
              <br />
              <strong>Portal Support Center:</strong>
              <br />
              National Scholarship Portal
              <br />
              Digital India Division
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
