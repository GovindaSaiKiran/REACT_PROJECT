import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange }) {
  return (
    <div className="relative max-w-2xl mx-auto mb-10 group animate-slide-up">
      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
        <Search className="h-5 w-5 text-slate-400 group-focus-within:text-primary-500 transition-colors" />
      </div>
      <input
        type="text"
        className="block w-full pl-12 pr-4 py-4 border-none rounded-2xl leading-5 bg-white dark:bg-dark-800 shadow-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-lg"
        placeholder="Search students by skills, name, or branch..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
