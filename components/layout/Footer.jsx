import Link from "next/link";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-black text-white border-t border-gray-800 mt-10">
      <div className="container mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="flex flex-col items-start">
          <h3 className="text-2xl font-extrabold text-green-500 mb-3">
            Dark Web Solution
          </h3>
          <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
            Innovative software and IT solutions with cutting-edge technology
            and expertise.
          </p>
          <div className="mt-6 flex gap-4">
            {[
              {
                icon: Facebook,
                href: "https://facebook.com",
                label: "Facebook",
              },
              { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
              {
                icon: Instagram,
                href: "https://instagram.com",
                label: "Instagram",
              },
              {
                icon: Linkedin,
                href: "https://linkedin.com",
                label: "LinkedIn",
              },
            ].map((social) => (
              <Link
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="text-gray-300 hover:text-green-400 transition-colors"
              >
                <social.icon className="h-5 w-5" />
              </Link>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-lg font-semibold text-green-400 mb-4">
            Services
          </h4>
          <nav className="flex flex-col gap-3 text-sm">
            {[
              "Custom Software Development",
              "Web & Mobile Applications",
              "Cloud Solutions",
              "UI/UX Design",
              "IT Consulting",
              "System Integration",
              "E-Commerce Solutions",
              "AI & Machine Learning",
              "Blockchain Development",
            ].map((service) => (
              <Link
                key={service}
                href={`/services#${service.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-gray-300 hover:text-green-400 transition-colors"
              >
                {service}
              </Link>
            ))}
          </nav>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-lg font-semibold text-green-400 mb-4">Company</h4>
          <nav className="flex flex-col gap-3 text-sm">
            {[
              "About Us",
              "Our Team",
              "Case Studies",
              "Careers",
              "Partnerships",
              "Blog",
              "Contact Us",
              "Privacy Policy",
              "Terms of Service",
            ].map((link) => (
              <Link
                key={link}
                href={`/${link.toLowerCase().replace(/\s+/g, "-")}`}
                className="text-gray-300 hover:text-green-400 transition-colors"
              >
                {link}
              </Link>
            ))}
          </nav>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-lg font-semibold text-green-400 mb-4">Contact</h4>
          <div className="flex flex-col gap-4 text-sm text-gray-300">
            <div className="flex items-start gap-3">
              <Phone className="h-4 w-4 mt-0.5 text-green-400" />
              <a
                href="tel:+923008124091"
                className="hover:text-green-400 transition-colors"
              >
                +92 300 8124091
              </a>
            </div>
            <div className="flex items-start gap-3">
              <Mail className="h-4 w-4 mt-0.5 text-green-400" />
              <a
                href="mailto:info@darkwebsolution.com"
                className="hover:text-green-400 transition-colors"
              >
                info@darkwebsolution.com
              </a>
            </div>
            <div className="flex items-start gap-3">
              <MapPin className="h-4 w-4 mt-0.5 text-green-400" />
              <span>
                Near C Mall, Puli Topp Khana,
                <br />
                Sialkot, Punjab, Pakistan
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="container mx-auto px-6 py-4 border-t border-gray-800 text-center text-xs text-gray-500">
        &copy; {new Date().getFullYear()} Dark Web Solution. All rights
        reserved.
      </div>
    </footer>
  );
}
