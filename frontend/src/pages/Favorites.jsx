/**
 * Favorites Page
 * Shows user's favorite movies (stored in local storage)
 */

import { useState, useEffect } from 'react';
import MovieCard from '../components/MovieCard';
import { getFavorites } from '../utils/localStorage';

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    loadFavorites();
    
    // Listen for storage changes
    const handleStorageChange = () => {
      loadFavorites();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-tab updates
    window.addEventListener('favoritesChanged', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('favoritesChanged', handleStorageChange);
    };
  }, []);

  const loadFavorites = () => {
    const favs = getFavorites();
    setFavorites(favs);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white mb-2">My Favorites</h1>
        <p className="text-slate-400">
          Your personally curated collection of favorite movies
        </p>
      </div>

      {favorites.length > 0 ? (
        <>
          <div className="mb-6">
            <p className="text-slate-400">
              {favorites.length} {favorites.length === 1 ? 'movie' : 'movies'} in your favorites
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {favorites.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        </>
      ) : (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">❤️</div>
          <h2 className="text-2xl font-bold text-white mb-2">No Favorites Yet</h2>
          <p className="text-slate-400 mb-8">
            Start adding movies to your favorites by clicking the heart icon on any movie card
          </p>
          <a href="/movies" className="btn-primary inline-block">
            Browse Movies
          </a>
        </div>
      )}
    </div>
  );
}
