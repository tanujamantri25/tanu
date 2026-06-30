import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Clock } from 'lucide-react';

const MovieCard = ({ movie }) => {
  const { _id, title, posterUrl, genre, duration, rating, ratingScore, status } = movie;

  return (
    <Link to={`/movie/${_id}`} className="movie-card glass glass-hover">
      <div className="movie-card-media">
        <img src={posterUrl} alt={title} loading="lazy" />
        
        {ratingScore > 0 && (
          <div className="movie-card-rating">
            <Star size={14} fill="#fbbf24" stroke="none" />
            <span>{ratingScore.toFixed(1)}</span>
          </div>
        )}
        
        <div className="movie-card-overlay">
          <div className="badge badge-primary">{status === 'now-showing' ? 'Book Now' : 'Coming Soon'}</div>
        </div>
      </div>
      
      <div className="movie-card-info">
        <h3 className="movie-card-title">{title}</h3>
        <div className="movie-card-meta">
          <span>{genre.slice(0, 2).join(', ')}</span>
          <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Clock size={12} />
            {duration}m
          </span>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
