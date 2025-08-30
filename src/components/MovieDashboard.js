import React from 'react';
import MovieCard from './MovieCard';

function MovieDashboard() {
  const movies = [
    {
      title: "Inception",
      rating: 5,
      isTrending: true,
      poster: "https://via.placeholder.com/150?text=Inception"
    },
    {
      title: "Interstellar",
      rating: 4,
      isTrending: false,
      poster: "https://via.placeholder.com/150?text=Interstellar"
    },
    {
      title: "The Dark Knight",
      rating: 5,
      isTrending: true,
      poster: "https://via.placeholder.com/150?text=Dark+Knight"
    },
    {
      title: "Tenet",
      rating: 3,
      isTrending: false,
      poster: "https://via.placeholder.com/150?text=Tenet"
    }
  ];

  return (
    <div>
      <h1>🎬 Movie Recommendations</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {movies.map((movie, index) => (
          <MovieCard
            key={index}
            title={movie.title}
            rating={movie.rating}
            isTrending={movie.isTrending}
            poster={movie.poster}
            footer={<button>Watch Now</button>}
          />
        ))}
      </div>
    </div>
  );
}

export default MovieDashboard;