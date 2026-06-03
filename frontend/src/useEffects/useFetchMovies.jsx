import axios from "axios";
import { useEffect, useState } from "react";

function useFetchMovies() {

    const [movies, SetMovies] = useState([]);
    const [filteredMovies, SetFilteredMovies] = useState(movies)

    useEffect(() => {
        axios
            .get("http://localhost:8000/movies")
            // .get("/api/3/movie/popular") with API TMDB direct 
            .then((response) => {
                const top10 = response.data.movies;
                // const top10 = response.data.results.slice(0,10); with API TMDB direct 
                SetMovies(top10);
                SetFilteredMovies(movies);
                console.log(response)

            })
            .catch((error) => {
                console.log(error)
            });
    }, [])

    return movies

}

export default useFetchMovies