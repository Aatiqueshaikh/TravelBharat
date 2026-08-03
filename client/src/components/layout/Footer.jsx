import { Link } from "react-router-dom";
import {
  FaMapMarkedAlt,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-slate-900 text-gray-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">

          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3">
              <FaMapMarkedAlt className="text-4xl text-blue-500" />

              <div>
                <h2 className="text-3xl font-bold text-white">
                  TravelBharat
                </h2>

                <p className="text-sm text-gray-400">
                  Explore India State by State
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-md leading-7">
              Discover India's rich heritage, nature, culture, adventure,
              and hidden gems through one beautiful platform.
            </p>

            {/* Social Icons */}
            <div className="mt-6 flex items-center gap-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg transition hover:bg-blue-600 hover:text-white"
              >
                <FaGithub />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg transition hover:bg-blue-600 hover:text-white"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg transition hover:bg-blue-600 hover:text-white"
              >
                <FaInstagram />
              </a>

              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-800 text-lg transition hover:bg-blue-600 hover:text-white"
              >
                <FaFacebook />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:pl-16">
            <h3 className="mb-5 text-xl font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              <li>
                <Link
                  to="/"
                  className="transition-colors hover:text-blue-400"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/states"
                  className="transition-colors hover:text-blue-400"
                >
                  States
                </Link>
              </li>

              <li>
                <Link
                  to="/categories"
                  className="transition-colors hover:text-blue-400"
                >
                  Categories
                </Link>
              </li>

              <li>
                <Link
                  to="/search"
                  className="transition-colors hover:text-blue-400"
                >
                  Search
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-xl font-semibold text-white">
              Contact
            </h3>

            <div className="space-y-4">
              <p className="flex items-center gap-3">
                <FaEnvelope className="text-blue-500" />
                <span>travelbharat@email.com</span>
              </p>

              <p className="flex items-center gap-3">
                <FaPhone className="text-blue-500" />
                <span>+91 98765 43210</span>
              </p>

              <p className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-blue-500" />
                <span>India</span>
              </p>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-slate-700 pt-6 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} TravelBharat. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}

export default Footer;