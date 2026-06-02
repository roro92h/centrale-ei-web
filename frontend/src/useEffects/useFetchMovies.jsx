import axios from "axios";
import { useEffect, useState } from "react";

function useFetchMovies() {

    const [movies, SetMovies] = useState([]);
    const [filteredMovies, SetFilteredMovies] = useState(movies)

    useEffect(() => {
        axios
            .get("/api/3/movie/popular")
            .then((response) => {
                const top10 = response.data.results.slice(0, 10);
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