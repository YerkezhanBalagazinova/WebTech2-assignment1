const movies = [
    { id: 1, title: "Interstellar", genre: "Sci-Fi", year: 2014, status: "Watched", rating: 9 },
    { id: 2, title: "Inception", genre: "Action", year: 2010, status: "Planned", rating: 0 },
    { id: 3, title: "The Notebook", genre: "Romance", year: 2004, status: "Watching", rating: 0 },
    { id: 4, title: "Harry Potter", genre: "Fantasy", year: 2001, status: "Watched", rating: 10 }
];



export function getAllMovies(search = "", status = "") {
    return movies.filter(movie =>
        movie.title.toLowerCase().includes(search.toLowerCase()) &&
        (!status || movie.status === status)
    );
}

export function getMovieById(id) {
    return movies.find(movie => movie.id === id);
}

export function createMovie(data) {
    const movie = {
        id: nextId++,
        title: data.title.trim(),
        genre: (data.genre || "").trim() || "Unknown",
        year: data.year,
        status: data.status,
        rating: data.rating || 0
    };
    movies.push(movie);
    return movie;
}

export function updateMovie(id, data) {
    const movie = getMovieById(id);
    if (!movie) return null;

    movie.title = data.title.trim();
    movie.year = data.year;
    movie.status = data.status;
    if (data.genre !== undefined) movie.genre = data.genre.trim() || "Unknown";
    if (data.rating !== undefined) movie.rating = data.rating;
    return movie;
}

export function deleteMovie(id) {
    const index = movies.findIndex(movie => movie.id === id);
    if (index === -1) return false;
    movies.splice(index, 1);
    return true;
}
