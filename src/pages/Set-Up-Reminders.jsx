import { Link } from 'react-router-dom';

export default function SetUpReminders() {
    return (
        <section className="relative -mx-6 -my-6 flex min-h-[calc(100vh-4.25rem)] items-center justify-center overflow-hidden bg-slate-50/60 px-6 py-16 animate-bounce-in">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/3 h-[min(75vw,38rem)] w-[min(75vw,38rem)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/10 blur-[100px] animate-pulse-glow sm:blur-[150px]"
            />

            <div className="relative z-10 w-full max-w-2xl rounded-3xl border border-white/80 bg-white/90 p-8 text-center shadow-xl shadow-blue-900/5 backdrop-blur-2xl sm:p-12">
                <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
                    Medication reminders
                </span>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Set Up Reminders
                </h1>
                <p className="mt-4 leading-relaxed text-slate-600">
                    Reminder scheduling is not connected yet. No medication details or reminder schedule will be saved from this page.
                </p>
                <Link
                    to="/services"
                    className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full border border-blue-200 px-6 py-3 font-semibold text-slate-800 transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                    Back to services
                </Link>
            </div>
        </section>
    );
}
