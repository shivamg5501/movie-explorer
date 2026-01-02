/**
 * Directors Page
 * Browse all directors
 */

import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { directorAPI } from '../services/api';
import Loading from '../components/Loading';
import Error from '../components/Error';

export default function Directors() {
  const [directors, setDirectors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadDirectors();
  }, []);

  const loadDirectors = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await directorAPI.getDirectors();
      setDirectors(data);
      setLoading(false);
    } catch (err) {
      console.error('Error loading directors:', err);
      setError('Failed to load directors. Please try again.');
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (error) return <Error message={error} onRetry={loadDirectors} />;

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold text-white mb-8">Directors</h1>

      {directors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {directors.map((director) => (
            <Link
              key={director._id}
              to={`/directors/${director._id}`}
              className="card p-6 hover:bg-slate-700 transition-colors"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-2xl">
                  🎬
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{director.name}</h3>
                  <p className="text-slate-400 text-sm">
                    {director.nationality}
                  </p>
                </div>
              </div>
              <p className="text-slate-300 text-sm line-clamp-3">
                {director.biography}
              </p>
              <div className="mt-4 text-blue-400 text-sm">
                Born {director.birth_year}
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🎬</div>
          <h3 className="text-2xl font-bold text-white mb-2">No Directors Found</h3>
          <p className="text-slate-400">Check back later for more directors</p>
        </div>
      )}
    </div>
  );
}
