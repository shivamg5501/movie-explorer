/**
 * Movies Page
 * Browse and filter movies
 */

import { useEffect, useState } from 'react';
import { movieAPI, genreAPI, directorAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import Error from '../components/Error';

export default function Movies() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [directors, setDirectors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Filter states
  const [filters, setFilters] = useState({
    genre: '',
    director: '',
    year: '',
  });

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadMovies();
  }, [filters]);

  const loadInitialData = async () => {
    try {
      const [genresData, directorsData] = await Promise.all([
        genreAPI.getGenres(),
        directorAPI.getDirectors(),
      ]);
      setGenres(genresData);
      setDirectors(directorsData);
    } catch (err) {
      console.error('Error loading initial data:', err);
    }
  };

  const loadMovies = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await movieAPI.getMovies(filters);
      setMovies(data);
      setLoading(false);
    } catch (err) {
      console.error('Error loading movies:', err);
      setError('Failed to load movies. Please try again.');
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const clearFilters = () => {
    setFilters({ genre: '', director: '', year: '' });
  };

  if (loading && movies.length === 0) return <Loading />;
  if (error) return <Error message={error} onRetry={loadMovies} />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Browse Movies</h1>

      {/* Filters */}
      <div className="bg-slate-800 rounded-lg p-6 mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Filters</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Genre Filter */}
          <div>
            <label className="block text-sm text-slate-400 mb-2">Genre</label>
            <select
              value={filters.genre}
              onChange={(e) => handleFilterChange('genre', e.target.value)}
              className="input-field"
            >
              <option value="">All Genres</option>
              {genres.map((genre) => (
                <option key={genre._id} value={genre.name}>
                  {genre.name}
                </option>
              ))}
            </select>
          </div>

          {/* Director Filter */}
          <div>
            <label className="block text-sm text-slate-400 mb-2">Director</label>
            <select
              value={filters.director}
              onChange={(e) => handleFilterChange('director', e.target.value)}
              className="input-field"
            >
              <option value="">All Directors</option>
              {directors.map((director) => (
                <option key={director._id} value={director.name}>
                  {director.name}
                </option>
              ))}
            </select>
          </div>

          {/* Year Filter */}
          <div>
            <label className="block text-sm text-slate-400 mb-2">Year</label>
            <input
              type="number"
              value={filters.year}
              onChange={(e) => handleFilterChange('year', e.target.value)}
              placeholder="e.g. 2010"
              className="input-field"
              min="1900"
              max={new Date().getFullYear()}
            />
          </div>

          {/* Clear Button */}
          <div className="flex items-end">
            <button
              onClick={clearFilters}
              className="w-full btn-secondary"
            >
              Clear Filters
            </button>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-slate-400">
          Found {movies.length} {movies.length === 1 ? 'movie' : 'movies'}
        </p>
      </div>

      {/* Movie Grid */}
      {loading ? (
        <Loading />
      ) : movies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎬</div>
          <h3 className="text-2xl font-bold text-white mb-2">No Movies Found</h3>
          <p className="text-slate-400 mb-6">
            Try adjusting your filters or search criteria
          </p>
          <button onClick={clearFilters} className="btn-primary">
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
