const API_KEY = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI2ZDYzODY1MzY4ZjE1ZmIyNjY4YWMyZGMzMjU2NTFlOCIsIm5iZiI6MTczOTI5MDgzNS4zMDgsInN1YiI6IjY3YWI3OGQzMDliODU1MWEwNGIwYTczOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.1CP1zSQ5MoKjRxY4cpGMYVuhQPTTPoHMHhQn0b3U8bM";
const BASE_URL = "https://api.themoviedb.org/3";

const API_OPTIONS = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  },
};

export const fetchMovies = async (endUrl) => {
  try {
    const response = await fetch(`${BASE_URL}${endUrl}`, API_OPTIONS);
    const data = await response.json();
    return data; 
  } catch (error) {
    console.error("Error fetching movies:", error);
    return [];
  }
};
