import './Movie.css';

function Movie({ movie }) {
    const date = new Date(movie.release_date).toLocaleDateString('fr-FR', {
        month: 'long',
        year: 'numeric'
    });

    return (
        <div className="movie-card">
            <img src={`https://image.tmdb.org/t/p/w500/${movie.backdrop_path}`} alt={movie.title} />
            <div className="bandeau">{movie.title}</div>
            <div className="date">{date}</div>
        </div>
    );
}
export default Movie