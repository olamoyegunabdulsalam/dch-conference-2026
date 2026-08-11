import { Link } from "react-router-dom";
import {
  FaLinkedinIn,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { FiMail, FiPhone, FiMapPin, FiArrowRight } from "react-icons/fi";
import Logo from "./ui/Logo";
import {
  CONFERENCE,
  NAV_LINKS,
  SOCIAL_LINKS,
  CONTACT,
  REGISTRATION_URL,
} from "../data/conferenceData";

const SOCIAL_ICONS = { FaLinkedinIn, FaInstagram, FaXTwitter, FaYoutube };

export default function Footer() {
  const quickLinks = NAV_LINKS.slice(0, 6);

  return (
    <footer id="footer" className="border-t border-white/10 bg-navy">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div>
            <Logo />
            <p className="mt-4 text-sm text-white/50">{CONFERENCE.tagline}</p>
            <div className="mt-5 flex items-center gap-3">
              {SOCIAL_LINKS.map((social, index) => {
                const Icon = SOCIAL_ICONS[social.icon];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition-colors duration-200 ${
                      index % 2 === 1
                        ? "hover:border-green hover:bg-green"
                        : "hover:border-blue hover:bg-blue"
                    } hover:text-white`}
                  >
                    <Icon className="text-sm" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-bold text-white">Quick Links</h3>
            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={`/${link.href}`}
                    className="text-sm text-white/55 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/about"
                  className="text-sm text-white/55 transition-colors hover:text-white"
                >
                  About DCH (Full Story)
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-white">Contact Us</h3>
            <ul className="mt-4 flex flex-col gap-3">
              <li className="flex items-center gap-2.5 text-sm text-white/55">
                <FiMail className="shrink-0 text-blue" aria-hidden="true" />
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-white"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/55">
                <FiPhone className="shrink-0 text-blue" aria-hidden="true" />
                <a
                  href={`tel:${CONTACT.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5 text-sm text-white/55">
                <FiMapPin className="shrink-0 text-blue" aria-hidden="true" />
                {CONTACT.location}
              </li>
            </ul>
          </div>

          {/* Registration */}
          <div>
            <h3 className="text-sm font-bold text-white">Register Now</h3>
            <p className="mt-4 text-sm text-white/55">
              Don't miss out on this transformative experience.
            </p>
            <a
              href={REGISTRATION_URL}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-blue px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-bright-blue"
            >
              Register Now <FiArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-center text-xs text-white/40">
          © 2026 David Career Hub (DCH). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
