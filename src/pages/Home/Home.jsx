import React from 'react';
import { Calendar, MapPin, ArrowRight, ShieldCheck } from 'lucide-react';
import Button from '../../components/button';
import { TRACKS_DATA } from '../../utils/MyContext';
import TrackCard from '../../components/tackcard';
export default function Home() {
    return (
        <div>
            <section className="relative overflow-hidden bg-slate-950 text-white">

                {/* Background Image */}
                <img
                    src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=2000&q=85"
                    className="absolute inset-0 z-0 h-full w-full object-cover object-center opacity-45"
                />
                {/* Background Overlay */}
                <div
                    aria-hidden="true"
                    className="absolute inset-0 z-10 bg-gradient-to-r from-slate-950/92 via-blue-950/85 to-slate-900/75"
                />
                {/* Main Content */}
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-36">
                    <div className="max-w-3xl">

                        {/* Theme Pill */}
                        <div className="inline-flex items-center gap-2 rounded-full bg-blue-500/20 border border-blue-300/30 px-4 py-1.5 text-xs sm:text-sm font-semibold text-blue-100 mb-6 backdrop-blur-xs">
                            <ShieldCheck
                                className="w-4 h-4 text-blue-300"
                                aria-hidden="true"
                            />

                            <span>
                                Artificial Intelligence · Law · Ethics · Justice
                            </span>
                        </div>

                        {/* Main Event Title */}
                        <h1
                            id="hero-heading"
                            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12]"
                        >
                            AI &amp; Law Summit 2026
                        </h1>

                        {/* Subtitle */}
                        <p className="mt-4 text-xl sm:text-2xl font-medium text-blue-100 leading-relaxed">
                            Bridging Artificial Intelligence and Justice.
                        </p>

                        {/* Date & Location */}
                        <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 text-sm sm:text-base text-slate-200">

                            <span className="inline-flex items-center gap-2 font-medium">
                                <Calendar
                                    className="w-5 h-5 text-blue-300"
                                    aria-hidden="true"
                                />
                                March 14-16, 2026
                            </span>

                            <span className="hidden sm:inline text-slate-500" aria-hidden="true">
                                ·
                            </span>
                            <span className="inline-flex items-center gap-2 font-medium">
                                <MapPin
                                    className="w-5 h-5 text-blue-300"
                                    aria-hidden="true"
                                />
                                Brussels, Belgium
                            </span>

                        </div>
                        {/* Register Button */}
                        <div className="mt-9 flex flex-wrap items-center gap-4">

                            <Button
                                to="/register"
                                size="lg"
                                className="!bg-blue-700 hover:!bg-blue-500 !text-white shadow-lg shadow-blue-950/40"
                            >
                                <span>Register Now</span>
                                <ArrowRight
                                    className="w-5 h-5"
                                    aria-hidden="true"
                                />
                            </Button>
                        </div>
                        <p className="mt-5 text-sm text-slate-400">
                            Join leading experts shaping the future of AI and justice.
                        </p>
                    </div>
                </div>
            </section>
            {/* section for tracks */}
            <section
                id="tracks"
                aria-labelledby="tracks-heading"
                className="py-20 bg-slate-50 scroll-mt-20"
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-2xl mb-12">
                        <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-800 bg-blue-100/80 px-3 py-1 rounded-full mb-3">
                            2026 Curriculum
                        </span>
                        <h2
                            id="tracks-heading"
                            className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight"
                        >
                            Three Focused Learning Tracks
                        </h2>
                        <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
                            Choose the track aligned with your goals. Every participant works on
                            real-world legal-tech and ethical AI challenges guided by industry mentors.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {TRACKS_DATA.map((track) => (
                            <TrackCard key={track.id} track={track} />
                        ))}
                    </div>
                </div>
            </section>

        </div>

    );
}

