import './css/MovieCard.css';


function MovieCard({ movie }) {
    function onFavoriteClick() {
        alert(`You favorited ${movie.title}`);
    }

    return (

        
        <>
            <div className="movie-card">
                <div className="movie-poster">
                    <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} />
                    <div className="movie-overlay">
                        <button className="favorite-button" onClick={onFavoriteClick}
                        >Favorite
                        </button>
                    </div>
                </div>
                <div className="movie-info">
                    <h2 className="movie-title">{movie.title}</h2>
                    <p className="movie-year">{movie.release_date}</p>  
                </div>
            </div>
        </>
        
    )
}

export default MovieCard;