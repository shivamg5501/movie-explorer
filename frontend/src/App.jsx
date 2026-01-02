/**
 * Main App Component
 * Handles routing and layout
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Movies from './pages/Movies';
import MovieDetail from './pages/MovieDetail';
import Actors from './pages/Actors';
import ActorDetail from './pages/ActorDetail';
import Directors from './pages/Directors';
import DirectorDetail from './pages/DirectorDetail';
import Favorites from './pages/Favorites';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Movies />} />
          <Route path="/movies/:id" element={<MovieDetail />} />
          <Route path="/actors" element={<Actors />} />
          <Route path="/actors/:id" element={<ActorDetail />} />
          <Route path="/directors" element={<Directors />} />
          <Route path="/directors/:id" element={<DirectorDetail />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
        
        {/* Footer */}
        <footer className="bg-slate-900 border-t border-slate-800 py-8 mt-12">
          <div className="container mx-auto px-4 text-center">
            <p className="text-slate-400">
              © 2024 Movie Explorer Platform. Built with React & FastAPI.
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
