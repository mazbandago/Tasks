import React from 'react';
import { Link } from 'react-router-dom';

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    url: 'https://facebook.com', // Replace with your actual Facebook page URL
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com', // Replace with your actual Twitter/X handle URL
    icon: (
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className=" bg-indigo-700 text-white shadow-inner mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Top Row: Brand & Social Links */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pb-6 border-b border-indigo-600">
          {/* Brand Logo */}
          <div className="text-center sm:text-left">
            <Link
              to="/"
              className="inline-flex items-center text-white text-xl font-extrabold tracking-wide"
            >
              <span>
                maz<span className="text-indigo-200">BANDAGO</span>
              </span>
            </Link>
            <p className="text-indigo-200 text-xs mt-1">
              Your trusted hub for breaking stories and general news.
            </p>
          </div>

          {/* Social Accounts */}
          <div className="flex items-center space-x-3">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Follow mazBANDAGO on ${social.name}`}
                className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-indigo-600 hover:bg-white hover:text-indigo-700 text-white text-sm font-semibold transition duration-150"
              >
                {social.icon}
                <span>{social.name}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Row: Copyright */}
        <div className="pt-4 flex flex-col sm:flex-row justify-between items-center text-xs text-indigo-200 gap-2">
          <p>&copy; {currentYear} mazBANDAGO. All rights reserved.</p>
          <p>Stay connected for live updates.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;