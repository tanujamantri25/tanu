import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Globe, ShieldAlert, Star, Ticket } from 'lucide-react';

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState('');
  const [availableDates, setAvailableDates] = useState([]);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        setLoading(true);
        // Fetch Movie Details
        const movieRes = await fetch(`http://localhost:5050/api/movies/${id}`);
        if (!movieRes.ok) throw new Error('Movie not found');
        const movieData = await movieRes.ok ? await movieRes.json() : null;
        setMovie(movieData);

        if (movieData && movieData.status === 'now-showing') {
          // Fetch Shows for Movie
          const showsRes = await fetch(`http://localhost:5050/api/shows/movie/${id}`);
          const showsData = await showsRes.json();
          setShows(showsData);

          // Get unique show dates
          const dates = [...new Set(showsData.map(show => show.date))].sort();
          setAvailableDates(dates);
          if (dates.length > 0) {
            setSelectedDate(dates[0]); // default to first date
          }
        }
        setLoading(false);
      } catch (err) {
        console.error('Error fetching details:', err);
        setLoading(false);
      }
    };

    fetchMovieDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="loader">
        <div className="spinner"></div>
        <p>Retrieving movie information...</p>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
        <ShieldAlert size={64} style={{ color: 'var(--danger)', marginBottom: '20px' }} />
        <h2>Movie Not Found</h2>
        <p>The movie details you requested could not be found.</p>
        <Link to="/" className="btn-primary" style={{ marginTop: '24px' }}>
          Back to Home
        </Link>
      </div>
    );
  }

  // Filter shows by selected date
  const filteredShows = shows.filter(show => show.date === selectedDate);

  // Helper to format date tab headers: YYYY-MM-DD -> "Today", "Tomorrow", "Mon, Jun 29"
  const formatDateHeader = (dateStr) => {
    const today = new Date();
    const dateObj = new Date(dateStr + 'T00:00:00');
    
    const diffTime = dateObj - new Date(today.getFullYear(), today.getMonth(), today.getDate());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Tomorrow';
    
    return dateObj.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  return (
    <div>
      {/* Backdrop Hero Image */}
      <div className="details-hero">
        <img src={movie.bannerUrl} alt={movie.title} className="details-hero-banner" />
        <div className="details-hero-overlay"></div>
      </div>

      <div className="container">
        <button onClick={() => navigate(-1)} className="btn-back">
          <ArrowLeft size={16} />
          Back
        </button>

        {/* Poster & Info Grid */}
        <div className="details-container">
          <div>
            <img src={movie.posterUrl} alt={movie.title} className="details-poster" />
          </div>

          <div className="details-content">
            <h1 className="details-title">{movie.title}</h1>
            
            <div className="details-badges">
              <span className="badge badge-primary" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Star size={14} fill="currentColor" stroke="none" />
                {movie.ratingScore.toFixed(1)} / 10
              </span>
              <span className="badge">{movie.rating}</span>
              <span className="badge">
                <Clock size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                {movie.duration} Mins
              </span>
              <span className="badge">
                <Globe size={12} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                {movie.language}
              </span>
            </div>

            <p className="details-desc">{movie.description}</p>

            {movie.cast && movie.cast.length > 0 && (
              <div className="details-cast">
                <h4 className="details-cast-title">Starring</h4>
                <div className="details-cast-list">
                  {movie.cast.map((actor, idx) => (
                    <span key={idx} className="badge">{actor}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Showtime Selection Section */}
        {movie.status === 'now-showing' ? (
          <div className="show-booking-section glass">
            <h3 style={{ fontSize: '22px', fontWeight: '700', marginBottom: '24px' }}>Select Showtime</h3>
            
            {availableDates.length > 0 ? (
              <>
                {/* Date Selection Tabs */}
                <div className="tabs" style={{ display: 'inline-flex', marginBottom: '30px' }}>
                  {availableDates.map((date) => (
                    <button
                      key={date}
                      className={`tab-btn ${selectedDate === date ? 'active' : ''}`}
                      onClick={() => setSelectedDate(date)}
                    >
                      {formatDateHeader(date)}
                    </button>
                  ))}
                </div>

                {/* Showtimes Grid */}
                {filteredShows.length > 0 ? (
                  <div className="shows-grid">
                    {filteredShows.map((show) => (
                      <div 
                        key={show._id} 
                        className="show-card glass glass-hover"
                        onClick={() => navigate(`/booking/${show._id}`)}
                      >
                        <div className="show-card-time">
                          <Ticket size={18} style={{ color: 'var(--primary)' }} />
                          {show.time}
                        </div>
                        <div className="show-card-hall">{show.hallName}</div>
                        <div className="show-card-footer">
                          <span>Available Seats</span>
                          <span className="show-card-price">${show.price.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No showtimes scheduled for this date.</p>
                )}
              </>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>No showtimes currently scheduled. Check back later!</p>
            )}
          </div>
        ) : (
          <div className="show-booking-section glass" style={{ textAlign: 'center', padding: '60px' }}>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--secondary)', marginBottom: '10px' }}>Coming Soon</h3>
            <p style={{ color: 'var(--text-muted)' }}>This movie is scheduled to release on {new Date(movie.releaseDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}. Ticket bookings will open soon!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetails;
