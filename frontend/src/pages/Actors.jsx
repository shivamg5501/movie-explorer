/**
 * Actors Page
 * Browse all actors
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { actorAPI } from '../services/api';
import Loading from '../components/Loading';
import Error from '../components/Error';

export default function Actors() {
  const [actors, setActors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadActors();
  }, []);

  const loadActors = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await actorAPI.getActors();
      setActors(data);
      setLoading(false);
    } catch (err) {
      console.error('Error loading actors:', err);
      setError('Failed to load actors. Please try again.');
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} onRetry={loadActors} />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Actors</h1>

      {actors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {actors.map((actor) => (
            <Link
              key={actor._id}
              to={`/actors/${actor._id}`}
              className="card p-6 hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center text-2xl">
                  🎭
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{actor.name}</h3>
                  <p className="text-slate-400 text-sm">
                    {actor.nationality}
                  </p>
                </div>
              </div>
              <p className="text-slate-300 text-sm line-clamp-3">
                {actor.biography}
              </p>
              <div className="mt-4 text-blue-400 text-sm">
                Born {actor.birth_year}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎭</div>
          <h3 className="text-2xl font-bold text-white mb-2">No Actors Found</h3>
          <p className="text-slate-400">Check back later for more actors</p>
        </div>
      )}
    </div>
  );
}
