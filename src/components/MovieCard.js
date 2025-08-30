import React from 'react';


function MovieCard({ title, rating, isTrending, poster, footer }) {
  const stars = "⭐".repeat(rating);

  return (
    <div className="movie-card">
      <img src={poster} alt={`${title} poster`} className="poster" />
      <h3>{title}</h3>
      <p>Rating: {stars}</p>
      {isTrending && <span className="badge">🔥 Trending</span>}
      <div className="footer">{footer}</div>
    </div>
  );
}

export default MovieCard;