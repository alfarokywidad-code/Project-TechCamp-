import { CheckCircle2, ArrowUpRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useContext } from "react";
import { MyContext } from '../utils/MyContext';

export default function TrackCard({ track }) {
  const navigate = useNavigate();
  const { setRegistration } = useContext(MyContext);

  const handleSelectTrack = () => {
    setRegistration((prev) => ({
      ...prev,
      track: track.title,
    }));
    navigate('/register');
  };

  return (
    <article className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md hover:border-blue-200 transition-all duration-300 flex flex-col">
      {/* Track Visual */}
      <div className="relative h-52 overflow-hidden bg-slate-100">
        <img
          src={track.image}
          alt={track.title}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-xs text-blue-900 text-xs font-bold px-3 py-1 rounded-full shadow-xs">
          {track.level}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-6 flex-1 flex flex-col">
        <div className="mb-2">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
            {track.duration}
          </p>
          <h3 className="mt-1 text-xl font-bold text-slate-900 group-hover:text-blue-800 transition-colors">
            {track.title}
          </h3>
        </div>

        <p className="text-sm font-semibold text-slate-800 mb-2">
          {track.shortDesc}
        </p>

        <p className="text-sm text-slate-600 leading-relaxed mb-5">
          {track.fullDesc}
        </p>

        {/* Key Topics */}
        <ul className="space-y-2 mb-6 mt-auto">
          {track.highlights.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
              <CheckCircle2
                className="w-4 h-4 text-blue-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={handleSelectTrack}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-50 hover:bg-blue-800 text-blue-900 hover:text-white font-semibold text-sm py-3 px-4 transition-colors cursor-pointer min-h-[44px]"
        >
          <span>Select {track.title}</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}
