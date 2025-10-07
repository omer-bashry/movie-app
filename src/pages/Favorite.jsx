import "../css/Favorite.css";
import { useMovieContext } from "../contexts/MovieContext";
import MovieCard from "../Components/MovieCard";
import { Link } from "react-router-dom";

function Favorite() {
  const { favorites } = useMovieContext();

  if (favorites.length !== 0) {
    console.log(favorites);
    return (
      <div>
        <h2>Yor Favorites</h2>
        <div className="movies-grid">
          {favorites.map((movie) => (
            <MovieCard movie={movie} key={movie.id} />
          ))}
        </div>
      </div>
    );
  } else {
    return (
      <div className="favorites-empty">
        <h2>No Favorite Movies Yet</h2>
        <p>
          Start adding movies to your favorites from home and they will appear
          here!
        </p>
        <Link to="/" className="navbar-link">
          Back Home
        </Link>
      </div>
    );
  }
}

export default Favorite;
