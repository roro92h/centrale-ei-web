import 'dotenv/config';
import axios from 'axios';
import { appDataSource } from './datasource.js';
import Movie from './entities/movie.js';

const API_TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJiNmVkODZiZjA1NWYyNmZkODA1ZWQxNGU3YzkyMmFmOSIsIm5iZiI6MTc4MDI5ODM1OC42ODUsInN1YiI6IjZhMWQzMjc2M2QzN2QwMjcwNzRhZDI3NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.npkAf_dfZ5c7bSxR03AB2mmceL9_HGvomcWt1iEaCj0";

async function seed() {
    // 1. On se connecte à la base de données
    await appDataSource.initialize();
    console.log("Base de données connectée !");

    // 2. On appelle l'API TMDB
    const response = await axios.get("https://api.themoviedb.org/3/movie/popular", {
        headers: { Authorization: `Bearer ${API_TOKEN}` }
    });

    const movies = response.data.results;

    // 3. On sauvegarde chaque film en base
    const movieRepository = appDataSource.getRepository(Movie);

    for (const film of movies) {
        const newMovie = movieRepository.create({
            title: film.title,
            release_date: film.release_date,
            language: film.original_language,
            synopsis: film.overview,
            poster_path: "https://image.tmdb.org/t/p/w500/"+film.poster_path
        });

        await movieRepository.save(newMovie);
        console.log(`Film sauvegardé : ${film.title}`);
    }

    console.log("Terminé !");
    process.exit(0); // on ferme le script proprement
}

seed();