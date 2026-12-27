import * as model from "../models/movieModel.js";


function validateMovie(movie) {
    if (!movie) return "Movie data is required";
    if (typeof movie.title !== "string" || !movie.title.trim()) {
        return "Invalid movie title";
    }
    if (!Number.isInteger(movie.year) || movie.year < 1888) {
        return "Invalid release year";
    }
    if (!["Planned", "Watching", "Watched"].includes(movie.status)) {
        return "Invalid movie status";
    }
    if (movie.genre !== undefined && typeof movie.genre !== "string") {
        return "Invalid movie genre";
    }
    const rating = movie.rating;
    if (rating !== undefined && (!Number.isInteger(rating) || rating < 0 || rating > 10)) {
        return "Invalid movie rating";
    }
    return null;
}

export function getMovies(req, res) {
    const { search = "", status = "" } = req.query;
    if (typeof search !== "string" || typeof status !== "string") {
        return res.status(400).json({ message: "Invalid search or status" });
    }
    res.status(200).json(model.getAllMovies(search, status));
}

export function getMovie(req, res) {
    const movie = model.getMovieById(req.movieId);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.status(200).json(movie);
}

export function addMovie(req, res) {
    const error = validateMovie(req.body);
    if (error) return res.status(400).json({ message: error });
    res.status(201).json(model.createMovie(req.body));
}

export function editMovie(req, res) {
    const error = validateMovie(req.body);
    if (error) return res.status(400).json({ message: error });

    const movie = model.updateMovie(req.movieId, req.body);
    if (!movie) return res.status(404).json({ message: "Movie not found" });
    res.status(200).json(movie);
}

export function removeMovie(req, res) {
    const deleted = model.deleteMovie(req.movieId);
    if (!deleted) return res.status(404).json({ message: "Movie not found" });
    res.status(204).send();
}
