import { CheckCircle2, Calendar, MapPin, ArrowRight, Home } from 'lucide-react';
import Button from '../../components/button';
import { useContext } from 'react';
import { MyContext } from '../../utils/MyContext';

export default function Success() {
    const { registration } = useContext(MyContext);

    return (
        <div className="py-14 sm:py-20 bg-slate-50 min-h-[calc(100vh-4.5rem)] flex items-center">
            <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-8 sm:p-10 text-center">
                    {/* Success Icon */}
                    <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-6">
                        <CheckCircle2 className="w-9 h-9" />
                    </div>

                    <span className="inline-block text-xs font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full mb-3">
                        Confirmed · {registration.referenceCode || 'ALS-2026-2048'}
                    </span>

                    <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
                        Registration Successful!
                    </h1>

                    <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
                        Thank you{registration.fullName ? `, ${registration.fullName}` : ''}! Your
                        participation at <strong>AI &amp; Law Summit 2026</strong> has been
                        recorded. A confirmation summary has been prepared for{' '}
                        <span className="font-semibold text-slate-800">
                            {registration.email || 'your email'}
                        </span>
                        .
                    </p>

                    {/* Summary Box */}
                    <div className="mt-8 rounded-2xl bg-slate-50 border border-slate-200 p-6 text-left space-y-3">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 font-medium">Selected Track</span>
                            <span className="font-bold text-blue-900 bg-blue-100 px-3 py-1 rounded-lg">
                                {registration.track || ''}
                            </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 font-medium">Event Dates</span>
                            <span className="font-semibold text-slate-900 inline-flex items-center gap-1.5">
                                <Calendar className="w-4 h-4 text-blue-700" />
                                March 14-16, 2026
                            </span>
                        </div>
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-slate-500 font-medium">Location</span>
                            <span className="font-semibold text-slate-900 inline-flex items-center gap-1.5">
                                <MapPin className="w-4 h-4 text-blue-700" />
                                Brussels, Belgium
                            </span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <Button to="/" variant="primary" className="w-full sm:w-auto">
                            <Home className="w-4 h-4" />
                            <span>Back to Home</span>
                        </Button>
                        <Button to="/coaches" variant="secondary" className="w-full sm:w-auto">
                            <span>Meet Your Coaches</span>
                            <ArrowRight className="w-4 h-4" />
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
