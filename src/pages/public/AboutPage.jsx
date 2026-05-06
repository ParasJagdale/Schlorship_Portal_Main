import SectionHeader from "../../components/common/SectionHeader";

function AboutPage() {
  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-r from-[#EF4B7D] via-[#B24BC3] to-[#5B6AEE] p-8 md:p-12 text-white shadow-soft">
        <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
          About National Scholarship Portal
        </h1>
        <p className="text-lg md:text-base text-white/90 max-w-2xl">
          The National Scholarship Portal is a modern platform that simulates a
          transparent, role-based scholarship system for Indian students and
          governance stakeholders. It demonstrates best practices in scholarship
          management across India.
        </p>
      </section>

      {/* Mission & Vision */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#EF4B7D]/10 to-[#F08C9E]/10 p-6 shadow-soft">
          <div className="inline-block rounded-lg bg-gradient-to-r from-[#EF4B7D] to-[#F08C9E] p-3 mb-4">
            <span className="text-2xl">🎯</span>
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Mission</h3>
          <p className="text-slate-600">
            To make scholarship access seamless, inclusive and traceable from
            application to final approval, ensuring every eligible student can
            discover and apply for available opportunities.
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#B24BC3]/10 to-[#D081D9]/10 p-6 shadow-soft">
          <div className="inline-block rounded-lg bg-gradient-to-r from-[#B24BC3] to-[#D081D9] p-3 mb-4">
            <span className="text-2xl">👁️</span>
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-3">Vision</h3>
          <p className="text-slate-600">
            To create a digital-first aid ecosystem that supports learners
            through data-driven transparency and enables institutions and
            government bodies to manage scholarships efficiently.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-soft">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">
          Why This Portal?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="rounded-lg bg-gradient-to-br from-[#5B6AEE] to-[#8B9BF5] p-3 text-white text-lg">
                ✓
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">
                Unified Platform
              </h4>
              <p className="text-sm text-slate-600">
                One portal for all stakeholders - Students, Institutes, State
                Officers, and Ministry Admin
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="rounded-lg bg-gradient-to-br from-[#1EC4BA] to-[#0FA9A3] p-3 text-white text-lg">
                ✓
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">Fast Discovery</h4>
              <p className="text-sm text-slate-600">
                Categorized schemes with powerful search and filtering
                capabilities
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="rounded-lg bg-gradient-to-br from-[#F97316] to-[#FCA962] p-3 text-white text-lg">
                ✓
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">
                Trackable Workflow
              </h4>
              <p className="text-sm text-slate-600">
                Complete visibility at every stage from application to approval
                and disbursal
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="rounded-lg bg-gradient-to-br from-[#EF4B7D] to-[#F08C9E] p-3 text-white text-lg">
                ✓
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-800 mb-1">
                Scalable Architecture
              </h4>
              <p className="text-sm text-slate-600">
                Module-driven design ready for backend integration and
                enterprise deployment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Roles */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-soft">
        <h3 className="text-2xl font-bold text-slate-800 mb-6">
          Stakeholder Roles
        </h3>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl bg-gradient-to-br from-[#EF4B7D]/5 to-[#F08C9E]/5 border border-[#EF4B7D]/20 p-5">
            <h4 className="text-lg font-bold bg-gradient-to-r from-[#EF4B7D] to-[#F08C9E] bg-clip-text text-transparent mb-2">
              👨‍🎓 Student
            </h4>
            <p className="text-sm text-slate-600">
              Apply for scholarships, track applications, upload documents and
              receive approvals
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#B24BC3]/5 to-[#D081D9]/5 border border-[#B24BC3]/20 p-5">
            <h4 className="text-lg font-bold bg-gradient-to-r from-[#B24BC3] to-[#D081D9] bg-clip-text text-transparent mb-2">
              🏫 Institute
            </h4>
            <p className="text-sm text-slate-600">
              Verify student applications, review eligibility criteria and
              endorse scholarships
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#5B6AEE]/5 to-[#8B9BF5]/5 border border-[#5B6AEE]/20 p-5">
            <h4 className="text-lg font-bold bg-gradient-to-r from-[#5B6AEE] to-[#8B9BF5] bg-clip-text text-transparent mb-2">
              🛡️ State Officer
            </h4>
            <p className="text-sm text-slate-600">
              Perform nodal scrutiny, verify authenticity and forward for final
              ministry approval
            </p>
          </div>
          <div className="rounded-2xl bg-gradient-to-br from-[#F97316]/5 to-[#FCA962]/5 border border-[#F97316]/20 p-5">
            <h4 className="text-lg font-bold bg-gradient-to-r from-[#F97316] to-[#FCA962] bg-clip-text text-transparent mb-2">
              🏛️ Ministry
            </h4>
            <p className="text-sm text-slate-600">
              Final approval, disbursal management, scheme creation and policy
              oversight
            </p>
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-blue-50 p-6 md:p-8 shadow-soft">
        <h3 className="text-2xl font-bold text-slate-800 mb-4">
          Technical Details
        </h3>
        <p className="text-slate-600 mb-4">
          National Scholarship Portal is built as a frontend prototype with
          React and Tailwind CSS. The application demonstrates modern UI/UX
          practices with a responsive design that works seamlessly across
          devices.
        </p>
        <ul className="space-y-2 text-slate-600">
          <li className="flex items-start gap-2">
            <span className="text-[#5B6AEE] font-bold">•</span>
            <span>
              <strong>Frontend Framework:</strong> React with React Router for
              navigation
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#5B6AEE] font-bold">•</span>
            <span>
              <strong>Styling:</strong> Tailwind CSS with custom configurations
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#5B6AEE] font-bold">•</span>
            <span>
              <strong>Data:</strong> Mock data files demonstrating data
              structure patterns
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#5B6AEE] font-bold">•</span>
            <span>
              <strong>Demo Purpose:</strong> Frontend-only case study ready for
              backend integration
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}

export default AboutPage;
