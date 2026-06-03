import express, { response } from 'express';
import { appDataSource } from '../datasource.js';
import Movie from '../entities/movie.js';


const router = express.Router();

router.get('/', function (req, res) {

    console.log("/movies has been called")
    appDataSource
        .getRepository(Movie)
        .find({})
        .then(function (movies) {
            res.json({ movies: movies });
        });
});


router.get('/:id', function (req, res) {

    console.log("/movies has been found")
    appDataSource
        .getRepository(Movie)
        .findOne({ where: { id: parseInt(req.params.id) } })
        .then(function (movie) {
            console.log("movie trouvé :", movie);
            if (!movie) {
                return res.status(404).json({ message: `No movie with id: ${req.params.id}` });
            }
            res.status(200).json({ movie: movie });
        })
        .catch(function (error) {
            console.error(error);
            res.status(500).json({ message: 'Server error' });
        });
});


router.post('/new', function (req, res) {
    console.log(req.body)

    const movieRepository = appDataSource.getRepository(Movie);
    const newMovie = movieRepository.create({
        title: req.body.title,
        release_date: req.body.release_date,
        synopsis: req.body.synopsis,
        language: req.body.language,
    });

    movieRepository
        .save(newMovie)
        .then(function (savedMovie) {
            res.status(201).json({
                message: 'Movie successfully created',
                id: savedMovie.id,
            });
        })
});

router.delete('/:Id', function (req, res) {
    appDataSource
        .getRepository(Movie)
        .delete({ id: req.params.Id })
        .then(function () {
            res.status(200).json({ message: `Movie ${req.params.Id} successfully deleted` });
        })
        .catch(function () {
            res.status(500).json({ message: 'Error while deleting the movie' });
        });
});


export default router;