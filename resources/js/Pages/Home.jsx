import MovieCard from './MovieCard.jsx'
import './css/Home.css';
import { useEffect, useState } from 'react';
import { getPopularMovies } from './services/api.js';
import { searchMovies } from './services/api.js';

function Home () {
    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.log("Error fetching popular movies:", error);
                setError("Failed to load movies...");
            } finally {
                setLoading(false);
            }
        }
        loadPopularMovies();
    }, []);

    const handleSearch = async (e) => {
        e.preventDefault();
        if(!searchQuery.trim()) return;
        if(loading) return;

        setLoading(true);
        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        } catch (error) {
            console.log("Error searching movies:", error);
            setError("Failed to search movies...");
        } finally {
            setLoading(false);
        }
    }
    
    
    return (
        <>
            <form onSubmit={handleSearch} className='search-form'>
                <input
                    type="text"
                    placeholder="Search movies..."
                    className='search-input'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">Search</button>
            </form>

            {error && <div className="error-message">{error}</div>}

            {loading ? (
                <div className="loading">Loading movies...</div>
            ) : (
                <div className="movies-grid">
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            )}
        </>
        
    );
}

export default Home;