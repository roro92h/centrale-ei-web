import logo from './logo.svg';
import './Home.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Movie from '../../components/Movie/movie';
import useFetchMovies from '../../useEffects/useFetchMovies';

const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9..."
axios.defaults.headers.common['Authorization'] = `Bearer ${API_TOKEN}`

function Home() {
  const [movieName, setMovieName] = useState("");
  const movies = useFetchMovies();
  const [filteredMovies, setFilteredMovies] = useState([]);
  const langues = ["toutes", ...new Set(movies.map((movie) => movie.original_language))];

  useEffect(() => {
    setFilteredMovies(movies); // ← synchronise quand movies est chargé
  }, [movies]);

  function maj_moviename(e) {
    setMovieName(e.target.value);
  }

  function filtrerParLangue(langue) {
    const resultat = movies.filter((movie) => movie.original_language === langue);
    setFilteredMovies(resultat);
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Reco de film</h1>
        <img src={logo} className="App-logo" alt="logo" />
        <p><input value={movieName} onChange={maj_moviename} /></p>
        <p>Your movie : {movieName}</p>

        <select onChange={(e) => {
  if (e.target.value === "toutes") {
    setFilteredMovies(movies);
  } else {
    filtrerParLangue(e.target.value);
  }
}}>
  {langues.map((langue) => (
    <option key={langue} value={langue}>{langue}</option>
  ))}
</select>

        <div className="movie-list">
          {filteredMovies.map((movie) => (
            <Movie key={movie.id} movie={movie} />
          ))}
        </div>

      </header>
    </div>
  );
}

export default Home;