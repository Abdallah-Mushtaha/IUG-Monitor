import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 w-fit shrink-0">
          <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-lg flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-sm md:text-lg">IUG</span>
          </div>
          <span className="text-lg md:text-xl font-bold text-gray-900 leading-tight">
            IUG Research Monitor
          </span>
        </Link>
      </div>
    </header>
  );
}
