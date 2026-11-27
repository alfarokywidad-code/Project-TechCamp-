import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Layers, CheckCircle2, ArrowRight, ArrowLeft, AlertCircle, Calendar, MapPin,} from 'lucide-react';
import Button from '../../components/button';
import { useContext } from "react";
import { TRACKS_DATA, MyContext } from '../../utils/MyContext';

export default function Register() {
  const navigate = useNavigate();
  const { user, registration, setRegistration } = useContext(MyContext);

  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: registration.fullName || user?.fullName || '',
    email: registration.email || user?.email || '',
    phone: registration.phone || '',
    track: registration.track || '',
  });
  const [errors, setErrors] = useState({});

  const validateStep1 = () => {
    const nextErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    const phoneDigits = formData.phone.replace(/[^0-9+]/g, '');
    if (!phoneDigits || phoneDigits.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1) {
      if (!validateStep1()) return;
      setRegistration((prev) => ({ ...prev, ...formData }));
      setStep(2);
    } else if (step === 2) {
      if (!formData.track) {
        setErrors({ track: 'Please select a learning track.' });
        return;
      }
      setErrors({});
      setRegistration((prev) => ({ ...prev, ...formData }));
      setStep(3);
    }
  };

  const handleConfirmRegistration = (e) => {
    e.preventDefault();
    const refCode = `ALS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setRegistration({
      ...formData,
      confirmed: true,
      referenceCode: refCode,
    });
    navigate('/success');
  };

  const stepsMeta = [
    { num: 1, label: 'Personal Information', icon: User },
    { num: 2, label: 'Choose a Track', icon: Layers },
    { num: 3, label: 'Summary & Confirmation', icon: CheckCircle2 },
  ];

  return (
    <div className="py-12 sm:py-16 bg-slate-50 min-h-[calc(100vh-4.5rem)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-8">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-blue-800 bg-blue-100 px-3 py-1 rounded-full mb-3">
            March 14-16, 2026 · Brussels
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Summit Registration
          </h1>
          <p className="mt-2 text-sm sm:text-base text-slate-600">
            Complete the three steps below to reserve your spot at AI &amp; Law Summit 2026.
          </p>
        </div>

        {/* 3-Step Progress Stepper */}
        <nav className="mb-8">
          <ol className="grid grid-cols-3 gap-2 sm:gap-4">
            {stepsMeta.map((item) => {
              const Icon = item.icon;
              const isActive = step === item.num;
              const isDone = step > item.num;
              return (
                <li
                  key={item.num}
                  className={`rounded-2xl border p-3 sm:p-4 transition-all ${
                    isActive
                      ? 'bg-blue-900 text-white border-blue-900 shadow-sm'
                      : isDone
                      ? 'bg-blue-50 text-blue-900 border-blue-200'
                      : 'bg-white text-slate-500 border-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 ${
                        isActive
                          ? 'bg-white text-blue-900'
                          : isDone
                          ? 'bg-blue-800 text-white'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {isDone ? '✓' : item.num}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider hidden sm:inline">
                      Step {item.num}
                    </span>
                  </div>
                  <p className="mt-2 text-xs sm:text-sm font-semibold leading-snug">
                    {item.label}
                  </p>
                </li>
              );
            })}
          </ol>
        </nav>

        {/* Main Form Card */}
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 sm:p-10">
          {/* STEP 1: PERSONAL INFORMATION */}
          {step === 1 && (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Step 1 - Personal Information
              </h2>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                Enter your personal details for your Brussels summit badge and confirmation.
              </p>

              <div className="space-y-5">
                <div>
                  <label
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="reg-fullName"
                    name="fullName"
                    type="text"
                    placeholder="e.g. Sophie Vermeulen"
                    value={formData.fullName}
                    onChange={(e) => {
                      setFormData({ ...formData, fullName: e.target.value });
                      if (errors.fullName) setErrors({ ...errors, fullName: '' });
                    }}
                    className={`w-full rounded-xl border px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors min-h-[46px] ${
                      errors.fullName
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-blue-700 focus:ring-blue-100'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="err-fullName"
                      className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Email Address <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="reg-email"
                    name="email"
                    type="email"
                    placeholder="sophie@example.eu"
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    className={`w-full rounded-xl border px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors min-h-[46px] ${
                      errors.email
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-blue-700 focus:ring-blue-100'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="err-email"
                      className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    className="block text-sm font-semibold text-slate-800 mb-1.5"
                  >
                    Phone Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="reg-phone"
                    name="phone"
                    type="tel"
                    placeholder="+32 470 12 34 56"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) setErrors({ ...errors, phone: '' });
                    }}
                    className={`w-full rounded-xl border px-4 py-3 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors min-h-[46px] ${
                      errors.phone
                        ? 'border-red-500 focus:ring-red-200'
                        : 'border-slate-300 focus:border-blue-700 focus:ring-blue-100'
                    }`}
                  />
                  {errors.phone && (
                    <p
                      id="err-phone"
                      className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <Button onClick={handleNextStep} size="lg">
                  <span>Continue to Track Selection</span>
                  <ArrowRight className="w-4 h-4"/>
                </Button>
              </div>
            </div>
          )}

          {/* STEP 2: CHOOSE A TRACK */}
          {step === 2 && (
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Step 2 - Choose a Track
              </h2>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                Select one of the three specialized tracks for March 14-16, 2026.
              </p>

              <fieldset className="space-y-4">
                <legend className="sr-only">Select your summit track</legend>
                {TRACKS_DATA.map((t) => {
                  const selected = formData.track === t.title;
                  return (
                    <label
                      key={t.id}
                      className={`block rounded-2xl border-2 p-5 cursor-pointer transition-all ${
                        selected
                          ? 'border-blue-800 bg-blue-50/70 shadow-xs'
                          : 'border-slate-200 hover:border-blue-300 bg-white'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <input
                          type="radio"
                          name="track"
                          value={t.title}
                          checked={selected}
                          onChange={() =>
                            setFormData({ ...formData, track: t.title })
                          }
                          className="mt-1.5 h-4 w-4 text-blue-800 border-slate-300 focus:ring-blue-700"
                        />
                        <div className="flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-base sm:text-lg font-bold text-slate-900">
                              {t.title}
                            </span>
                            <span className="text-xs font-semibold text-blue-800 bg-white border border-blue-200 px-2.5 py-0.5 rounded-full">
                              {t.level}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-slate-600">{t.fullDesc}</p>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </fieldset>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <Button variant="secondary" onClick={() => setStep(1)}>
                  <ArrowLeft className="w-4 h-4"/>
                  <span>Back</span>
                </Button>
                <Button onClick={handleNextStep} size="lg">
                  <span>Review Summary</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}

          {/* STEP 3: SUMMARY & CONFIRMATION */}
          {step === 3 && (
            <form onSubmit={handleConfirmRegistration}>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                Step 3 - Summary &amp; Confirmation
              </h2>
              <p className="text-sm text-slate-600 mt-1 mb-6">
                Please verify your personal details and selected track before confirming.
              </p>

              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Participant Name
                    </p>
                    <p className="mt-1 text-base font-bold text-slate-900">
                      {formData.fullName}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Email Address
                    </p>
                    <p className="mt-1 text-base font-semibold text-slate-900 break-all">
                      {formData.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Phone Number
                    </p>
                    <p className="mt-1 text-base font-semibold text-slate-900">
                      {formData.phone}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Selected Track
                    </p>
                    <p className="mt-1 inline-block text-sm font-bold text-blue-900 bg-blue-100 px-3 py-1 rounded-lg">
                      {formData.track}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <Calendar className="w-4 h-4 text-blue-700" />
                    March 14-16, 2026
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <MapPin className="w-4 h-4 text-blue-700"  />
                    Brussels, Belgium
                  </span>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <Button
                  type="button"
                  variant="secondary"
                  onClick={() => setStep(2)}
                >
                  <ArrowLeft className="w-4 h-4"  />
                  <span>Edit Selection</span>
                </Button>
                <Button type="submit" size="lg">
                  <CheckCircle2 className="w-5 h-5"  />
                  <span>Confirm Registration</span>
                </Button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}