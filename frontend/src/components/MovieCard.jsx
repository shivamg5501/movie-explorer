/**
 * MovieCard Component
 * Displays a movie card with basic information
 */

import { Link } from 'react-router-dom';
import { addToFavorites, removeFromFavorites, isFavorite } from '../utils/localStorage';
import { useState } from 'react';

export default function MovieCard({ movie }) {
  const [favorite, setFavorite] = useState(isFavorite(movie._id));

  const toggleFavorite = (e) => {
    e.preventDefault(); // Prevent navigation when clicking heart
    
    if (favorite) {
      removeFromFavorites(movie._id);
      setFavorite(false);
    } else {
      addToFavorites(movie);
      setFavorite(true);
    }
  };

  return (
    <Link to={`/movies/${movie._id}`} className="block">
      <div className="card h-full flex flex-col relative">
        {/* Favorite Button */}
        <button
          onClick={toggleFavorite}
          className="absolute top-2 right-2 z-10 bg-slate-900/80 p-2 rounded-full hover:bg-slate-900 transition-colors"
          aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <span className={`text-2xl ${favorite ? 'text-red-500' : 'text-slate-400'}`}>
            {favorite ? '❤️' : '🤍'}
          </span>
        </button>

        {/* Movie Poster */}
        <div className="h-64 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
          {movie.poster_url ? (
            <img
              src={movie.poster_url}
              alt={movie.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <span className="text-6xl">🎬</span>
          )}
        </div>

        {/* Movie Info */}
        <div className="p-4 flex-grow flex flex-col">
          <h3 className="text-xl font-bold text-white mb-2 line-clamp-2">
            {movie.title}
          </h3>
          
          <div className="flex items-center justify-between text-sm text-slate-400 mb-2">
            <span>{movie.release_year}</span>
            <span className="flex items-center">
              ⭐ {movie.rating}/10
            </span>
          </div>
          
          <p className="text-sm text-slate-300 line-clamp-3 mb-4">
            {movie.description}
          </p>
          
          <div className="mt-auto">
            <span className="text-xs text-blue-400">
              Duration: {movie.duration} min
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
