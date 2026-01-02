/**
 * MovieDetail Page
 * Shows detailed information about a specific movie
 */

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { movieAPI } from '../services/api';
import Loading from '../components/Loading';
import Error from '../components/Error';
import { addToFavorites, removeFromFavorites, isFavorite } from '../utils/localStorage';

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [favorite, setFavorite] = useState(false);

  useEffect(() => {
    loadMovie();
  }, [id]);

  const loadMovie = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await movieAPI.getMovieDetail(id);
      setMovie(data);
      setFavorite(isFavorite(id));
      setLoading(false);
    } catch (err) {
      console.error('Error loading movie:', err);
      setError('Failed to load movie details. Please try again.');
      setLoading(false);
    }
  };

  const toggleFavorite = () => {
    if (favorite) {
      removeFromFavorites(id);
      setFavorite(false);
    } else {
      addToFavorites(movie);
      setFavorite(true);
    }
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} onRetry={loadMovie} />;
  if (!movie) return <Error message="Movie not found" />;

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Movie Poster */}
            <div>
              <div className="card overflow-hidden">
                {movie.poster_url ? (
                  <img
                    src={movie.poster_url}
                    alt={movie.title}
                    className="w-full h-auto"
                  />
                ) : (
                  <div className="h-96 bg-gradient-to-br from-blue-900 to-purple-900 flex items-center justify-center">
                    <span className="text-9xl">🎬</span>
                  </div>
                )}
              </div>
            </div>

            {/* Movie Info */}
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold text-white mb-4">{movie.title}</h1>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-slate-300">{movie.release_year}</span>
                <span className="text-slate-300">•</span>
                <span className="text-slate-300">{movie.duration} min</span>
                <span className="text-slate-300">•</span>
                <span className="flex items-center text-yellow-400">
                  ⭐ {movie.rating}/10
                </span>
              </div>

              {/* Genres */}
              {movie.genres && movie.genres.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm text-slate-400 mb-2">Genres</h3>
                  <div className="flex flex-wrap gap-2">
                    {movie.genres.map((genre) => (
                      <span
                        key={genre._id}
                        className="px-3 py-1 bg-blue-600 text-white rounded-full text-sm"
                      >
                        {genre.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-2">Description</h3>
                <p className="text-slate-300 leading-relaxed">{movie.description}</p>
              </div>

              {/* Favorite Button */}
              <button
                onClick={toggleFavorite}
                className={`btn-${favorite ? 'secondary' : 'primary'} flex items-center gap-2`}
              >
                <span>{favorite ? '❤️' : '🤍'}</span>
                {favorite ? 'Remove from Favorites' : 'Add to Favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Cast and Crew */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Director */}
          {movie.director && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Director</h2>
              <Link
                to={`/directors/${movie.director._id}`}
                className="card p-4 block hover:bg-slate-700 transition-colors"
              >
                <h3 className="text-xl font-bold text-white">{movie.director.name}</h3>
                <p className="text-slate-400 text-sm mt-1">
                  {movie.director.nationality} • Born {movie.director.birth_year}
                </p>
                <p className="text-slate-300 mt-2">{movie.director.biography}</p>
              </Link>
            </div>
          )}

          {/* Cast */}
          {movie.actors && movie.actors.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-white mb-4">Cast</h2>
              <div className="space-y-3">
                {movie.actors.map((actor) => (
                  <Link
                    key={actor._id}
                    to={`/actors/${actor._id}`}
                    className="card p-4 block hover:bg-slate-700 transition-colors"
                  >
                    <h3 className="text-lg font-bold text-white">{actor.name}</h3>
                    <p className="text-slate-400 text-sm">
                      {actor.nationality} • Born {actor.birth_year}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Reviews */}
        {movie.reviews && movie.reviews.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-white mb-4">Reviews</h2>
            <div className="space-y-4">
              {movie.reviews.map((review, index) => (
                <div key={index} className="card p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-white">{review.user}</span>
                    <span className="text-yellow-400">⭐ {review.rating}/10</span>
                  </div>
                  <p className="text-slate-300">{review.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
