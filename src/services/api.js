const Base_URL = "https://api.themoviedb.org/3";
const API_Key = "86758cf36fe10fb00afbe66fef3aa9f9";

export const getPopularMovies = async () => {
  const response = await fetch(`${Base_URL}/movie/popular?api_key=${API_Key}`);
  const data = await response.json();
  return data.results;
};

export const searchMovies = async (query) => {
  const response = await fetch(
    `${Base_URL}/search/movie?api_key=${API_Key}&query=${encodeURIComponent(
      query
    )}`
  );
  const data = await response.json();
  return data.results;
};
