import { Link } from 'react-router-dom';

export default function FindFacility() {
    return (
        <section className="relative -mx-6 -my-6 flex min-h-[calc(100vh-4.25rem)] items-center justify-center overflow-hidden bg-slate-50/60 px-6 py-16 animate-bounce-in">
            <div className="relative z-10 w-full max-w-2xl rounded-3xl border border-blue-100 bg-white/90 p-8 text-center shadow-xl shadow-blue-900/5 sm:p-12">
                <span className="mb-4 inline-block rounded-full bg-blue-100 px-4 py-1.5 text-sm font-semibold text-blue-700">
                    Care near you
                </span>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Find a nearby facility
                </h1>
                <p className="mt-4 leading-relaxed text-slate-600">
                    The facility directory is not available yet. You can continue to appointment information while we prepare this feature.
                </p>
                <Link
                    to="/book-appointment"
                    className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                >
                    Explore appointment booking
                </Link>
            </div>
        </section>
    );
}