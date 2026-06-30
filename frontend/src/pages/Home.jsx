import React, { useState, useEffect } from 'react';
import { Film, Play, Star, Calendar } from 'lucide-react';
import MovieCard from '../components/MovieCard';

const Home = ({ searchVal }) => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('now-showing'); // 'now-showing' or 'coming-soon'

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        const url = `http://localhost:5050/api/movies?status=${activeTab}&search=${searchVal}`;
        const res = await fetch(url);
        const data = await res.json();
        setMovies(data);
        setLoading(false);
      } catch (err) {
        console.error('Error fetching movies:', err);
        setLoading(false);
      }
    };

    fetchMovies();
  }, [activeTab, searchVal]);

  // Find a movie to display in the highlight billboard (e.g. Dune or Oppenheimer if present, else first movie)
  const billboardMovie = movies.find(m => m.status === 'now-showing') || movies[0];

  return (
    <div className="container">
      {/* Billboard Hero Section (Only show on Home when not searching or searching matches it) */}
      {!loading && billboardMovie && !searchVal && (
        <div className="billboard">
          <img 
            src={billboardMovie.bannerUrl} 
            alt={billboardMovie.title} 
            className="billboard-image" 
          />
          <div className="billboard-overlay"></div>
          <div className="billboard-content">
            <span className="billboard-badge">Now Showing</span>
            <h1 className="billboard-title">{billboardMovie.title}</h1>
            <div className="billboard-meta">
              <span>
                <Star size={16} fill="#fbbf24" stroke="none" />
                {billboardMovie.ratingScore} Rating
              </span>
              <span>•</span>
              <span>{billboardMovie.genre.join(', ')}</span>
              <span>•</span>
              <span>{billboardMovie.duration} Mins</span>
            </div>
            <p className="details-desc" style={{ fontSize: '15px', marginBottom: '24px' }}>
              {billboardMovie.description.length > 180 
                ? billboardMovie.description.substring(0, 180) + '...' 
                : billboardMovie.description}
            </p>
            <a href={`/movie/${billboardMovie._id}`} className="btn-primary">
              <Play size={18} fill="currentColor" />
              Book Tickets
            </a>
          </div>
        </div>
      )}

      {/* Movie Section Navigation */}
      <div className="section-header">
        <h2 className="section-title">
          <Film size={24} style={{ color: 'var(--primary)' }} />
          {searchVal ? `Search Results for "${searchVal}"` : activeTab === 'now-showing' ? 'Now Showing' : 'Coming Soon'}
        </h2>
        
        {!searchVal && (
          <div className="tabs">
            <button 
              className={`tab-btn ${activeTab === 'now-showing' ? 'active' : ''}`}
              onClick={() => setActiveTab('now-showing')}
            >
              In Theaters
            </button>
            <button 
              className={`tab-btn ${activeTab === 'coming-soon' ? 'active' : ''}`}
              onClick={() => setActiveTab('coming-soon')}
            >
              Coming Soon
            </button>
          </div>
        )}
      </div>

      {loading ? (
        <div className="loader">
          <div className="spinner"></div>
          <p>Loading cinematic experiences...</p>
        </div>
      ) : movies.length > 0 ? (
        <div className="movie-grid">
          {movies.map((movie) => (
            <MovieCard key={movie._id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="loader" style={{ padding: '60px 0' }}>
          <Film size={48} style={{ opacity: 0.3, marginBottom: '16px' }} />
          <h3>No movies found</h3>
          <p>Try searching for a different title or select another category.</p>
        </div>
      )}
    </div>
  );
};

export default Home;
