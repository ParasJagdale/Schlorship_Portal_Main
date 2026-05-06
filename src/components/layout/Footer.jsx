import { Phone, Mail, MapPin } from "lucide-react";

function Footer() {
  const logos = [
    { src: "/meity.png", alt: "MeitY" },
    { src: "/logo_nic.png", alt: "NIC" },
    { src: "/indiagov.png", alt: "India Government" },
    { src: "/DBT.png", alt: "DBT" },
    { src: "/mygov.png", alt: "MyGov" },
    { src: "/di.png", alt: "Digital India" },
  ];

  return (
    <footer className="mt-12 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6">
        {/* Government Logos Section */}
        <div className="mb-8 pb-8 border-b border-slate-200">
          <h3 className="text-center mb-6 text-sm font-semibold text-slate-700 uppercase tracking-wider">
            In Partnership With
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-4 md:gap-6">
            {logos.map((logo, index) => (
              <div
                key={index}
                className="h-12 md:h-16 flex items-center justify-center"
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  className="h-full object-contain max-w-[100px]"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Footer Content */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* About */}
          <div>
            <h3 className="mb-3 text-lg font-bold text-slate-900">
              National Scholarship Portal
            </h3>
            <p className="text-sm text-slate-600">
              Unified scholarship discovery, application and approval workflow
              for students, institutions, and government officers.
            </p>
            <p className="mt-3 text-xs text-slate-500">Academic Year 2025-26</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-3 font-bold text-slate-900">Quick Links</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a href="/" className="hover:text-[#5B6AEE] transition">
                  Home
                </a>
              </li>
              <li>
                <a href="/schemes" className="hover:text-[#5B6AEE] transition">
                  Browse Schemes
                </a>
              </li>
              <li>
                <a href="/about" className="hover:text-[#5B6AEE] transition">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="hover:text-[#5B6AEE] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* For Roles */}
          <div>
            <h4 className="mb-3 font-bold text-slate-900">For You</h4>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <a
                  href="/auth/student-login"
                  className="hover:text-[#5B6AEE] transition"
                >
                  Students
                </a>
              </li>
              <li>
                <a
                  href="/auth/institute-login"
                  className="hover:text-[#5B6AEE] transition"
                >
                  Institutions
                </a>
              </li>
              <li>
                <a
                  href="/auth/state-login"
                  className="hover:text-[#5B6AEE] transition"
                >
                  State Officers
                </a>
              </li>
              <li>
                <a
                  href="/auth/ministry-login"
                  className="hover:text-[#5B6AEE] transition"
                >
                  Ministry Admin
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-3 font-bold text-slate-900">Contact</h4>
            <div className="space-y-3 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <Phone size={16} />
                <span>1800-120-8040</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={16} />
                <span>support@nsp.gov.in</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={16} className="mt-1" />
                <span>
                  Ministry of Education
                  <br />
                  Government of India
                </span>
              </div>
            </div>
          </div>
        </div>

        <hr className="my-6 border-slate-200" />

        <div className="flex flex-col items-center justify-between gap-4 text-xs text-slate-500 md:flex-row">
          <p>© 2025-26 National Scholarship Portal. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#privacy" className="hover:text-[#5B6AEE] transition">
              Privacy Policy
            </a>
            <a href="#terms" className="hover:text-[#5B6AEE] transition">
              Terms & Conditions
            </a>
            <a
              href="#accessibility"
              className="hover:text-[#5B6AEE] transition"
            >
              Accessibility
            </a>
          </div>
          <p>Designed & Developed by Ministry of Education</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
