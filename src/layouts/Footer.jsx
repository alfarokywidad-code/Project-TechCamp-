import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Mail, MapPin, Phone,  Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center">
                <Scale className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-extrabold text-white text-base leading-tight">
                  AI &amp; Law Summit 2026
                </p>
                <p className="text-xs text-blue-300 font-medium">
                  TechCamp · Brussels
                </p>
              </div>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              Bridging Artificial Intelligence, Law, Ethics, and Justice through
              hands-on workshops and international policy dialogue.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="hover:text-white transition-colors">
                  Home &amp; Tracks
                </Link>
              </li>
              <li>
                <Link to="/coaches" className="hover:text-white transition-colors">
                  Coaches &amp; Speakers
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition-colors">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white transition-colors">
                  Event Registration
                </Link>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Participant Portal
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/login" className="hover:text-white transition-colors">
                  Member Login
                </Link>
              </li>
              <li>
                <Link to="/signup" className="hover:text-white transition-colors">
                  Create Account
                </Link>
              </li>
              <li>
                <span className="text-slate-400">March 14-16, 2026</span>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Contact Brussels Desk
            </h2>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-blue-400 shrink-0 mt-1" aria-hidden="true" />
                <span>Mont des Arts / Kunstberg, 1000 Brussels, Belgium</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <a
                  href="mailto:info@ailawsummit.eu"
                  className="hover:text-white transition-colors"
                >
                  info@ailawsummit.eu
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-400 shrink-0" aria-hidden="true" />
                <span>+32 2 555 01 94</span>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href=""
                className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-300 hover:bg-blue-700 hover:text-white hover:border-blue-600 transition-colors"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2026 AI &amp; Law Summit · Brussels. All rights reserved.</p>
          <p>Artificial Intelligence · Law · Ethics · Justice</p>
        </div>
      </div>
    </footer>
  );
}
