import { useState } from "react";
import MainLogo from "../assets/MainLogo.png";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50">
      <nav>
        <div className="max-w-[1400px] mx-auto px-2 sm:px-8 lg:px-16">

          <div className="flex h-24 items-center justify-between">

            {/* Logo */}

            <a
              href="#home"
              className="flex items-center gap-3 -ml-1 sm:ml-0"
            >
              <img
                src={MainLogo}
                alt="Clinic Logo"
                className="h-10 w-auto object-contain"
              />

              {/* Uncomment if you want text beside logo */}

              {/*

              <div className="text-white">

                <h1 className="text-xl font-medium tracking-wide">
                  Garekar's
                </h1>

                <p className="text-xs tracking-[0.3em] uppercase">
                  MD Skin Clinic
                </p>

              </div>

              */}

            </a>

            {/* Desktop Navigation */}

            <ul className="hidden md:flex items-center gap-12">

              {NAV_LINKS.map((link) => (

                <li key={link.label}>

                  <a
                    href={link.href}
                    className="
                      relative
                      text-[#90216d]
                      text-base
                      tracking-wide
                      font-semibold
                      transition-colors
                      duration-300

                      hover:text-[#a63a84]

                      after:absolute
                      after:left-0
                      after:-bottom-1
                      after:h-[1px]
                      after:w-0
                      after:bg-[#90216d]
                      after:transition-all
                      after:duration-300

                      hover:after:w-full
                    "
                  >
                    {link.label}
                  </a>

                </li>

              ))}

            </ul>

            {/* Mobile Button */}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-[#90216d]"
              aria-label="Toggle Navigation"
            >
              <svg
                className="w-7 h-7"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>

          </div>

        </div>

        {/* Mobile Menu */}

        {isMenuOpen && (

          <div
            className="
              md:hidden
              bg-[#fdf2fa]
              shadow-lg
              shadow-[#90216d]/10
              rounded-b-2xl
            "
          >
            <div className="max-w-[1400px] mx-auto px-2 sm:px-8 py-5">

              <ul className="flex flex-col">

                {NAV_LINKS.map((link) => (

                  <li key={link.label}>

                    <a
                      href={link.href}
                      onClick={() => setIsMenuOpen(false)}
                      className="
                        block
                        py-4

                        text-[#90216d]
                        text-base
                        font-medium

                        border-b
                        border-[#f3d9e8]

                        hover:text-[#a63a84]
                        transition-colors
                      "
                    >
                      {link.label}
                    </a>

                  </li>

                ))}

              </ul>

            </div>

          </div>

        )}

      </nav>
    </header>
  );
}