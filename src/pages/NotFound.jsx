import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center animate-fade-in px-4">
      <div className="text-9xl font-extrabold text-slate-200 dark:text-slate-800 mb-4 tracking-tighter">
        404
      </div>
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
        Page Not Found
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-md">
        Sorry, we couldn't find the page you're looking for. It might have been moved or doesn't exist.
      </p>
      <Link 
        to="/home" 
        className="px-6 py-3 bg-primary-600 text-white font-medium rounded-xl hover:bg-primary-700 transition-colors shadow-lg shadow-primary-500/30"
      >
        Go back home
      </Link>
    </div>
  );
}
