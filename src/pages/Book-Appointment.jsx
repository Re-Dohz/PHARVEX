import { Link } from 'react-router-dom';
import { useState } from 'react';

export default function BookAppointment() {
    const [consultationType, setConsultationType] = useState('');
    const [specialty, setSpecialty] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [confirmationMessage, setConfirmationMessage] = useState('');

    const consultationTypes = [
        { value: 'Virtual Video Call', description: 'Meet with a clinician online.' },
        { value: 'In-Clinic Visit', description: 'Visit a care facility in person.' },
        { value: 'Urgent Care Chat', description: 'Discuss a time-sensitive concern.' },
    ];
    const timeSlots = ['09:00 AM', '11:30 AM', '02:00 PM', '04:30 PM'];

    return (
        <section className="relative -mx-6 -my-6 min-h-[calc(100vh-4.25rem)] overflow-hidden bg-slate-50/60 py-12 animate-bounce-in sm:py-16">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/4 h-[min(75vw,38rem)] w-[min(75vw,38rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px] animate-pulse-glow sm:blur-[150px]"
            />

            <div className="relative z-10 mx-auto max-w-7xl px-6">
                <header className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
                    <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
                        Appointment Preview
                    </span>
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Schedule Your Consultation
                    </h1>
                    <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
                        Choose a care type and a time that works for you. This demo does not submit or store appointment details.
                    </p>
                </header>

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3 lg:gap-8">
                    <form
                        aria-label="Appointment details"
                        onSubmit={(event) => event.preventDefault()}
                        className="space-y-6 lg:col-span-2"
                    >
                        <section className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-blue-900/5 backdrop-blur-2xl sm:p-8">
                            <fieldset>
                                <legend className="text-lg font-bold text-slate-900">
                                    Consultation type
                                </legend>
                                <p className="mt-1 text-sm text-slate-500">
                                    Choose how you would like to meet.
                                </p>
                                {/* Native radio controls keep the option cards keyboard accessible. */}
                                <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                                    {consultationTypes.map((option) => (
                                        <label
                                            key={option.value}
                                            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 ${
                                                consultationType === option.value
                                                    ? 'border-blue-300 bg-blue-50/80 ring-2 ring-blue-500/20'
                                                    : 'border-slate-200 bg-white/70 hover:border-blue-200 hover:bg-blue-50/40'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="consultationType"
                                                value={option.value}
                                                checked={consultationType === option.value}
                                                onChange={(event) => setConsultationType(event.target.value)}
                                                className="mt-1 h-4 w-4 shrink-0 accent-blue-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                                            />
                                            <span>
                                                <span className="block text-sm font-semibold text-slate-900">
                                                    {option.value}
                                                </span>
                                                <span className="mt-1 block text-xs leading-relaxed text-slate-500">
                                                    {option.description}
                                                </span>
                                            </span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>

                            <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="appointment-specialty" className="block text-sm font-bold text-slate-800">
                                        Department / specialty
                                    </label>
                                    <select
                                        id="appointment-specialty"
                                        value={specialty}
                                        onChange={(event) => setSpecialty(event.target.value)}
                                        className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5 text-sm font-medium text-slate-800 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                    >
                                        <option value="">Select a specialty</option>
                                        <option>General Practice</option>
                                        <option>Cardiology</option>
                                        <option>Pediatrics</option>
                                        <option>Dermatology</option>
                                        <option>Mental Wellness</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="appointment-date" className="block text-sm font-bold text-slate-800">
                                        Preferred date
                                    </label>
                                    <input
                                        id="appointment-date"
                                        type="date"
                                        value={date}
                                        onChange={(event) => setDate(event.target.value)}
                                        className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3 text-sm font-medium text-slate-800 outline-none transition-all focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>
                            </div>

                            <fieldset className="mt-7">
                                <legend className="text-sm font-bold text-slate-800">
                                    Available time
                                </legend>
                                <p className="mt-1 text-xs text-slate-500">
                                    Example time slots; live availability is not checked.
                                </p>
                                {/* Example slots are selectable locally; no scheduling service is queried. */}
                                <div className="mt-3 flex flex-wrap gap-2">
                                    {timeSlots.map((slot) => (
                                        <label
                                            key={slot}
                                            className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-blue-500/30 ${
                                                time === slot
                                                    ? 'border-blue-600 bg-blue-600 text-white shadow-md shadow-blue-500/20'
                                                    : 'border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:bg-blue-50'
                                            }`}
                                        >
                                            <input
                                                type="radio"
                                                name="appointmentTime"
                                                value={slot}
                                                checked={time === slot}
                                                onChange={(event) => setTime(event.target.value)}
                                                className="sr-only"
                                            />
                                            {slot}
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                        </section>

                        <section className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-blue-900/5 backdrop-blur-2xl sm:p-8">
                            <h2 className="text-lg font-bold text-slate-900">
                                Your details
                            </h2>
                            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label htmlFor="patient-name" className="block text-sm font-bold text-slate-800">
                                        Full name
                                    </label>
                                    <input
                                        id="patient-name"
                                        name="patientName"
                                        type="text"
                                        autoComplete="name"
                                        placeholder="Your full name"
                                        className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="patient-contact" className="block text-sm font-bold text-slate-800">
                                        Phone or email
                                    </label>
                                    <input
                                        id="patient-contact"
                                        name="patientContact"
                                        type="text"
                                        autoComplete="email"
                                        placeholder="How can we reach you?"
                                        className="w-full rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                    />
                                </div>
                            </div>
                            <div className="mt-4 space-y-2">
                                <label htmlFor="visit-reason" className="block text-sm font-bold text-slate-800">
                                    Reason for visit
                                </label>
                                <textarea
                                    id="visit-reason"
                                    name="visitReason"
                                    rows={3}
                                    placeholder="Briefly describe what you would like help with."
                                    className="w-full resize-y rounded-2xl border border-slate-200/80 bg-slate-50/80 px-4 py-3.5 text-sm font-medium text-slate-900 outline-none transition-all placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
                                />
                            </div>
                            <Link
                                to="/find-a-facility"
                                className="mt-6 inline-flex min-h-11 items-center text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                            >
                                Back to find a facility
                            </Link>
                        </section>
                    </form>

                    <aside className="lg:sticky lg:top-28">
                        <section aria-labelledby="booking-summary-title" className="rounded-3xl border border-blue-100 bg-white/90 p-6 shadow-2xl shadow-blue-900/10 backdrop-blur-2xl sm:p-7">
                            <div className="flex items-center gap-2">
                                <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-amber-500 animate-pulse motion-reduce:animate-none" />
                                <span className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                                    Demo availability
                                </span>
                            </div>
                            <h2 id="booking-summary-title" className="mt-4 text-xl font-extrabold text-slate-900">
                                Booking summary
                            </h2>
                            <p className="mt-1 text-sm leading-relaxed text-slate-500">
                                Your selections appear here. Availability is not live.
                            </p>

                            <dl aria-live="polite" aria-atomic="true" className="mt-6 divide-y divide-slate-100">
                                <div className="flex items-start justify-between gap-4 py-3">
                                    <dt className="text-sm text-slate-500">Consultation</dt>
                                    <dd className="text-right text-sm font-semibold text-slate-800">
                                        {consultationType || 'Not selected'}
                                    </dd>
                                </div>
                                <div className="flex items-start justify-between gap-4 py-3">
                                    <dt className="text-sm text-slate-500">Specialty</dt>
                                    <dd className="text-right text-sm font-semibold text-slate-800">
                                        {specialty || 'Not selected'}
                                    </dd>
                                </div>
                                <div className="flex items-start justify-between gap-4 py-3">
                                    <dt className="text-sm text-slate-500">Date</dt>
                                    <dd className="text-right text-sm font-semibold text-slate-800">
                                        {date || 'Not selected'}
                                    </dd>
                                </div>
                                <div className="flex items-start justify-between gap-4 py-3">
                                    <dt className="text-sm text-slate-500">Time</dt>
                                    <dd className="text-right text-sm font-semibold text-slate-800">
                                        {time || 'Not selected'}
                                    </dd>
                                </div>
                            </dl>

                            <button
                                type="button"
                                onClick={() => setConfirmationMessage('Booking is not connected yet. No appointment has been requested.')}
                                className="group/btn relative mt-5 w-full overflow-hidden rounded-2xl bg-blue-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/30 transition-all duration-300 hover:scale-[1.02] hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/40 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30"
                            >
                                <span aria-hidden="true" className="absolute inset-0 h-full w-full translate-y-full bg-white/20 transition-transform duration-300 group-hover/btn:translate-y-0" />
                                <span className="relative z-10">Confirm Appointment</span>
                            </button>

                            {confirmationMessage && (
                                <p role="status" className="mt-4 rounded-xl bg-blue-50 px-4 py-3 text-center text-sm leading-relaxed text-blue-800">
                                    {confirmationMessage}
                                </p>
                            )}

                            <p className="mt-5 rounded-2xl border border-amber-100 bg-amber-50/80 p-4 text-xs leading-relaxed text-amber-900">
                                For a medical emergency, contact your local emergency services.
                            </p>
                        </section>
                    </aside>
                </div>
            </div>
        </section>
    );
}