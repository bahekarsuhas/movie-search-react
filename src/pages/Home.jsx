import MovieCard from "../components/MovieCard";
import { useEffect, useState } from "react";
import "../css/Home.css";
import { searchMovies, getPopularMovies } from "../services/api";

function Home() {

  const [searchQuery, setSearchQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);


  useEffect(() => {
   const loadPopularMovies = async () => {
      try {
        setLoading(true);
        const popularMovies = await getPopularMovies();
        setMovies(popularMovies);
      } catch(err) {
        console.log(err);
        setError('Failed to load movie ...');
      } finally {
        setLoading(false);
      }
   }
   loadPopularMovies();
  }, []);

    const handleSearch = async (event) => {
     event.preventDefault();
     if(!searchQuery.trim()) return;
     if(loading) return;

     setLoading(true);
     try {
       const searchResults = await searchMovies(searchQuery);
       setMovies(searchResults);
       setError(null);

     } catch(err) {
        console.log(err);
        setError("Failed to search movies....");

     } finally {
        setLoading(false);
     }
    }

    return (

        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
              <input type="text" 
                     placeholder="Search for movies..." 
                     value={searchQuery}
                     onChange={(e) => setSearchQuery(e.target.value)}
                     className="search-input" />
              <button className="search-btn" type="submit">Search</button>
            </form>

           {error && <div className="error-message">{error}</div>}

           {loading ? (
            <div className="loading">loading... </div>
           ) : (
            <div className="movies-grid">
                {
                    movies?.map((movie) => (
                   movie.title.toLowerCase().includes(searchQuery) && <MovieCard movie={movie} key={movie.id}/> 
                    ))
                }
            </div>
           )}
            
        </div>
    );
}

export default Home;