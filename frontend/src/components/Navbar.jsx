/**
 * Navbar Component
 * Main navigation bar for the application
 */

import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => {
    return location.pathname === path;
  };
  
  const navLinkClass = (path) => {
    return `px-4 py-2 rounded-lg transition-colors duration-200 ${
      isActive(path)
        ? 'bg-blue-600 text-white'
        : 'text-slate-300 hover:bg-slate-700 hover:text-white'
    }`;
  };

  return (
    <nav className="bg-slate-900 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl">🎬</span>
            <span className="text-xl font-bold text-white">Movie Explorer</span>
          </Link>
          
          {/* Navigation Links */}
          <div className="flex space-x-2">
            <Link to="/" className={navLinkClass('/')}>
              Home
            </Link>
            <Link to="/movies" className={navLinkClass('/movies')}>
              Movies
            </Link>
            <Link to="/actors" className={navLinkClass('/actors')}>
              Actors
            </Link>
            <Link to="/directors" className={navLinkClass('/directors')}>
              Directors
            </Link>
            <Link to="/favorites" className={navLinkClass('/favorites')}>
              ⭐ Favorites
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
