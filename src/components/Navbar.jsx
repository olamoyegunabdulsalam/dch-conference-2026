import { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";
import Logo from "./ui/Logo";
import { NAV_LINKS, REGISTRATION_URL } from "../data/conferenceData";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleLinkClick = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/95 backdrop-blur supports-[backdrop-filter]:bg-navy/80">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-6 lg:h-20 lg:px-8">
        <Logo />

        {/* Desktop links */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                to={`/${link.href}`}
                className="text-sm font-medium text-white/70 transition-colors duration-200 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={REGISTRATION_URL}
          className="hidden rounded-lg bg-green px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_0_0_rgba(22,163,74,0.4)] transition-all duration-200 hover:bg-green-dark lg:inline-block"
        >
          Register Now
        </a>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="flex h-9 w-9 items-center justify-center rounded-md text-white lg:hidden"
        >
          {isOpen ? (
            <FiX className="text-2xl" />
          ) : (
            <FiMenu className="text-2xl" />
          )}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-navy transition-[max-height,opacity] duration-300 ease-in-out lg:hidden ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col gap-1 px-5 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                to={`/${link.href}`}
                onClick={handleLinkClick}
                className="block rounded-md px-2 py-2.5 text-sm font-medium text-white/80 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <a
              href={REGISTRATION_URL}
              onClick={handleLinkClick}
              className="block rounded-lg bg-green px-5 py-3 text-center text-sm font-semibold text-white transition-colors duration-200 hover:bg-green-dark"
            >
              Register Now
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
