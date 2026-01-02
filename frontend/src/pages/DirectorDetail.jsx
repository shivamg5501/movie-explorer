/**
 * DirectorDetail Page
 * Shows detailed information about a specific director
 */

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { directorAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import Error from '../components/Error';

export default function DirectorDetail() {
  const { id } = useParams();
  const [director, setDirector] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDirector();
  }, [id]);

  const loadDirector = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await directorAPI.getDirectorDetail(id);
      setDirector(data);
      setLoading(false);
    } catch (err) {
      console.error('Error loading director:', err);
      setError('Failed to load director details. Please try again.');
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} onRetry={loadDirector} />;
  if (!director) return <Error message="Director not found" />;

  return (
    <div className="min-h-screen">
      {/* Director Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-4xl">
              🎬
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{director.name}</h1>
              <p className="text-slate-300">
                {director.nationality} • Born {director.birth_year}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Director Info */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Biography</h2>
          <div className="card p-6">
            <p className="text-slate-300 leading-relaxed">{director.biography}</p>
          </div>
        </div>

        {/* Filmography */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">
            Directed Movies ({director.movies ? director.movies.length : 0} films)
          </h2>
          
          {director.movies && director.movies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {director.movies.map((movie) => (
                <MovieCard key={movie._id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎬</div>
              <p className="text-slate-400">No movies found for this director</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
