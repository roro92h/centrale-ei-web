import './Movie.css';

function Movie({ movie }) {
    const date = new Date(movie.release_date).toLocaleDateString('fr-FR', {
        month: 'long',
        year: 'numeric'
    });

    return (
        <div className="movie-card">
            <img src={movie.poster_path} alt={movie.title} />
            <div className="bandeau">{movie.title}</div>
            <div className="date">{date}</div>
        </div>
    );
}
export default Movie