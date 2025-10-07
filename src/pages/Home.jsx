import "../css/Home.css";
import MovieCard from "../Components/MovieCard";
import { useState, useEffect } from "react";
import { getPopularMovies, searchMovies } from "../services/api";

function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  const handleSubmitForm = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    if (loading) return;
    setLoading(true);
    try {
      const seachResults = await searchMovies(searchQuery);
      setMovies(seachResults);
      setError(null);
    } catch (err) {
      console.log(err);
      setError("Can't Search This ...");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const loadPopularMovies = async () => {
      try {
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
        // console.log(popularMovies);
      } catch (err) {
        console.log(err);
        setError("Failed To Load Movies ...");
      } finally {
        setLoading(false);
      }
    };
    loadPopularMovies();
  }, []);

  return (
    <>
      <form onSubmit={handleSubmitForm} className="search-form">
        <input
          className="search-input"
          type="text"
          placeholder="Search For A Movie ..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-button">
          Search
        </button>
      </form>
      <div className="home">
        {error && <div className="error-message"></div>}

        {loading ? (
          <div className="loading"></div>
        ) : (
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard movie={movie} key={movie.id} />
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default Home;
