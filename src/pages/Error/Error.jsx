import { Link } from 'react-router-dom';
import {  Home } from 'lucide-react';

export default function Error() {
  return (
    <div className="min-h-[95vh] bg-white flex items-center justify-center px-6 py-16">

      <div className="max-w-lg w-full text-center">

        {/* Error Number */}
        <h1 className="text-8xl sm:text-9xl font-extrabold text-blue-600 tracking-tight">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-4 text-2xl sm:text-3xl font-extrabold text-slate-900">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mt-4 text-base sm:text-lg text-slate-500 leading-relaxed">
          Sorry, the page you are looking for doesn't exist
          or may have been moved.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-7 py-3 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-semibold shadow-md shadow-blue-200 transition-all duration-300 hover:-translate-y-1"
          >
            <Home className="w-5 h-5" />
            Back to Home
          </Link>

       
        </div>

        {/* Footer Text */}
        <p className="mt-12 text-sm font-medium text-slate-400">
          AI &amp; Law Summit <span className="text-blue-600">·</span> Brussels 2026
        </p>

      </div>
    </div>
  );
}
