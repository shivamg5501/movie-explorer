/**
 * ActorDetail Page
 * Shows detailed information about a specific actor
 */

import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { actorAPI } from '../services/api';
import MovieCard from '../components/MovieCard';
import Loading from '../components/Loading';
import Error from '../components/Error';

export default function ActorDetail() {
  const { id } = useParams();
  const [actor, setActor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadActor();
  }, [id]);

  const loadActor = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await actorAPI.getActorDetail(id);
      setActor(data);
      setLoading(false);
    } catch (err) {
      console.error('Error loading actor:', err);
      setError('Failed to load actor details. Please try again.');
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} onRetry={loadActor} />;
  if (!actor) return <Error message="Actor not found" />;

  return (
    <div className="min-h-screen">
      {/* Actor Header */}
      <div className="bg-gradient-to-r from-purple-900 to-blue-900 py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-4xl">
              🎭
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">{actor.name}</h1>
              <p className="text-slate-300">
                {actor.nationality} • Born {actor.birth_year}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Actor Info */}
      <div className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-4">Biography</h2>
          <div className="card p-6">
            <p className="text-slate-300 leading-relaxed">{actor.biography}</p>
          </div>
        </div>

        {/* Filmography */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6">
            Filmography ({actor.movies ? actor.movies.length : 0} movies)
          </h2>
          
          {actor.movies && actor.movies.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {actor.movies.map((movie) => (
                <MovieCard key={movie._id} movie={movie} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🎬</div>
              <p className="text-slate-400">No movies found for this actor</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
