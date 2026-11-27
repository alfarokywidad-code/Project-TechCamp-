import  { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Scale } from 'lucide-react';
import Button from '../components/button';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();


  // !Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleTracksClick = (e) => {
    setMenuOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('tracks');
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'text-blue-800 bg-blue-50 font-semibold'
        : 'text-slate-700 hover:text-blue-800 hover:bg-slate-100/80'
    }`;

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          {/* Left: Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 group focus-visible:outline-blue-700 rounded-lg"
            aria-label="AI & Law Summit 2026 Home"
          >
            <div className="w-10 h-10 rounded-xl bg-blue-900 text-white flex items-center justify-center shadow-xs group-hover:bg-blue-800 transition-colors">
              <Scale className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-slate-900 text-base sm:text-lg leading-tight tracking-tight">
                AI &amp; Law Summit
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-widest text-blue-700">
                Brussels 2026
              </span>
            </div>
          </Link>

          {/* Center: Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-1 lg:gap-2"
          >
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <Link
              to="/#tracks"
              onClick={handleTracksClick}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:text-blue-800 hover:bg-slate-100/80 transition-colors"
            >
              Tracks
            </Link>
            <NavLink to="/coaches" className={navLinkClass}>
              Coaches
            </NavLink>
            <NavLink to="/faq" className={navLinkClass}>
              FAQ
            </NavLink>
          </nav>

          {/* Right: Login & Register Now (Desktop) */}
          <div className="hidden md:flex items-center gap-3">
          
            <Button to="/register" variant="primary" size="sm">
              Register Now
            </Button>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="flex md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? 'Close main menu' : 'Open main menu'}
              className="inline-flex items-center justify-center p-2.5 rounded-xl text-slate-700 hover:text-blue-800 hover:bg-slate-100 transition-colors min-h-[44px] min-w-[44px]"
            >
              {menuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <Link
              to="/#tracks"
              onClick={handleTracksClick}
              className="px-3 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:text-blue-800 hover:bg-slate-100"
            >
              Tracks
            </Link>
            <NavLink to="/coaches" className={navLinkClass}>
              Coaches
            </NavLink>
            <NavLink to="/faq" className={navLinkClass}>
              FAQ
            </NavLink>
          </nav>

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2.5">
           
            <Button to="/register" variant="primary" className="w-full justify-center">
              Register Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
