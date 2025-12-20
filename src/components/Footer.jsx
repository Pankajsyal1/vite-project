import React from "react";
import {
  APP_NAME,
  APP_NAME_SHORT,
  APP_VERSION,
  AUTHOR,
  SOCIAL_MEDIA,
  YEAR,
} from "../config";
import { Link } from "react-router-dom";
import { ROUTES } from "../constants/routes";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {APP_NAME_SHORT}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white">{APP_NAME}</h3>
            </div>
            <p className="text-gray-400">
              Professional markdown editor with advanced features and beautiful
              design.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Features</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Real-time Preview</li>
              <li>Keyboard Shortcuts</li>
              <li>File Management</li>
              <li>Export Options</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link to={ROUTES.ABOUT}>About</Link>
              </li>
              <li>
                <Link to={ROUTES.CONTACT}>Contact</Link>
              </li>
              <li>
                <Link to={ROUTES.TERMS_OF_SERVICE}>Terms of Service</Link>
              </li>
              <li>
                <Link to={ROUTES.PRIVACY_POLICY}>Privacy Policy</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Connect</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href={SOCIAL_MEDIA.github} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a href={SOCIAL_MEDIA.twitter} target="_blank" rel="noopener noreferrer">Twitter</a></li>
              <li><a href={SOCIAL_MEDIA.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a href={SOCIAL_MEDIA.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">
                  {APP_NAME_SHORT}
                </span>
              </div>
              <div className="text-sm">
                Made with <span className="text-red-500 animate-pulse">❤️</span>{" "}
                by <span className="font-semibold text-blue-400">{AUTHOR}</span>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <span>
                &copy; {YEAR} {APP_NAME}
              </span>
              <span>Powered by React & Tailwind CSS</span>
              <span>Version {APP_VERSION}</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
