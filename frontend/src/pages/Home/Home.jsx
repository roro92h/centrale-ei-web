import logo from './logo.svg';
import './Home.css';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Movie from '../../components/Movie/movie';
import useFetchMovies from '../../useEffects/useFetchMovies';

const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNmVkODZiZjA1NWYyNmZkODA1ZWQxNGU3YzkyMmFmOSIsIm5iZiI6MTc4MDI5ODM1OC42ODUsInN1YiI6IjZhMWQzMjc2M2QzN2QwMjcwNzRhZDI3NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.npkAf_dfZ5c7bSxR03AB2mmceL9_HGvomcWt1iEaCj0"
axios.defaults.headers.common['Authorization'] = `Bearer ${API_TOKEN}`

function Home() {
  const [movieName, setMovieName] = useState("");
  const movies = useFetchMovies();
  const [filteredMovies, setFilteredMovies] = useState([]);
  const langues = ["toutes", ...new Set(movies.map((movie) => movie.language))];

  useEffect(() => {
    setFilteredMovies(movies); // ← synchronise quand movies est chargé
  }, [movies]);

  function maj_moviename(e) {
    setMovieName(e.target.value);
  }

  function filtrerParLangue(langue) {
    const resultat = movies.filter((movie) => movie.language === langue);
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
    <option key={crypto.randomUUID()} value={langue}>{langue}</option>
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