/**
 * Home Page
 * Landing page with featured content
 */

import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { movieAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadMovies();
  }, []);

  const loadMovies = async () => {
    try {
      const data = await movieAPI.getMovies();
      setMovies(data.slice(0, 6)); // Show first 6 movies
      setLoading(false);
    } catch (error) {
      console.error('Error loading movies:', error);
      setLoading(false);
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-white mb-4">
            Welcome to Movie Explorer
          </h1>
          <p className="text-xl text-slate-200 mb-8 max-w-2xl mx-auto">
            Discover amazing movies, explore talented actors and directors, 
            and find your next favorite film!
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/movies" className="btn-primary text-lg px-8 py-3">
              Browse Movies
            </Link>
            <Link to="/favorites" className="btn-secondary text-lg px-8 py-3">
              My Favorites
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Movies */}
      <div className="container mx-auto px-4 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl font-bold text-white">Featured Movies</h2>
          <Link to="/movies" className="text-blue-400 hover:text-blue-300">
            View All →
          </Link>
        </div>

        {movies.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {movies.map((movie) => (
              <MovieCard key={movie._id} movie={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-slate-400">No movies available</p>
          </div>
        )}
      </div>

      {/* Features Section */}
      <div className="bg-slate-900 py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Explore Our Features
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🎬</div>
              <h3 className="text-xl font-bold text-white mb-2">Browse Movies</h3>
              <p className="text-slate-400">
                Discover thousands of movies with detailed information
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">🎭</div>
              <h3 className="text-xl font-bold text-white mb-2">Explore Actors</h3>
              <p className="text-slate-400">
                Learn about your favorite actors and their filmography
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⭐</div>
              <h3 className="text-xl font-bold text-white mb-2">Save Favorites</h3>
              <p className="text-slate-400">
                Keep track of movies you love and want to watch
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
