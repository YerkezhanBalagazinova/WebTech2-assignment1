const movieList = document.getElementById('movieList');
const searchInput = document.getElementById('searchInput');
const message = document.getElementById('message');

const searchButton = document.getElementById('searchButton');
const showAllButton = document.getElementById('showAllButton');

const movieForm = document.getElementById('movieForm');
const movieTitle = document.getElementById('movieTitle');
const movieGenre = document.getElementById('movieGenre');
const movieYear = document.getElementById('movieYear');
const movieStatus = document.getElementById('movieStatus');
const movieRating = document.getElementById('movieRating');

const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const formTitle = document.getElementById('formTitle');

const api = '/api/movies';

let editingId = null;

async function getMovies(search = '') {
    try {
        let url = api;

        if (search) {
            url += `?search=${encodeURIComponent(search)}`;
        }

        const response = await fetch(url);
        const movies = await response.json();

        if (!response.ok) {
            throw new Error(movies.message);
        }

        displayMovies(movies);
        message.textContent = '';

    } catch (error) {
        message.textContent = error.message;
    }
}

function displayMovies(movies) {
    movieList.innerHTML = '';

    if (movies.length === 0) {
        movieList.innerHTML = '<p>No movies found.</p>';
        return;
    }

    movies.forEach(movie => {
        const card = document.createElement('div');

        card.className = 'movie-card';

        let statusClass = 'status-planned';

        if (movie.status === 'Watched') {
            statusClass = 'status-watched';
        } else if (movie.status === 'Watching') {
            statusClass = 'status-watching';
        }

        card.innerHTML = `
            <h3>${movie.title}</h3>
            <p>Genre: ${movie.genre}</p>
            <p>Year: ${movie.year}</p>
            <p>Status:</p>

            <span class="status ${statusClass}">
                ${movie.status}
            </span>

            <p>Rating: ${movie.rating}/10</p>

            <button class="edit-button" data-id="${movie.id}">
                Edit
            </button>

            <button class="delete-button" data-id="${movie.id}">
                Delete
            </button>
        `;

        movieList.appendChild(card);
    });
}

searchButton.addEventListener('click', () => {
    const search = searchInput.value.trim();
    getMovies(search);
});

showAllButton.addEventListener('click', () => {
    searchInput.value = '';
    getMovies();
});

movieForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const movie = {
        title: movieTitle.value.trim(),
        genre: movieGenre.value.trim() || 'Unknown',
        year: Number(movieYear.value),
        status: movieStatus.value,
        rating: Number(movieRating.value) || 0
    };

    let url = api;
    let method = 'POST';

    if (editingId !== null) {
        url = api + '/' + editingId;
        method = 'PUT';
    }

    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(movie)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message);
        }

        resetForm();
        searchInput.value = '';
        getMovies();

        message.textContent = 'Movie saved successfully!';

    } catch (error) {
        message.textContent = error.message;
    }
});

async function editMovie(id) {
    try {
        const response = await fetch(api + '/' + id);
        const movie = await response.json();

        if (!response.ok) {
            throw new Error(movie.message);
        }

        editingId = movie.id;

        movieTitle.value = movie.title;
        movieGenre.value = movie.genre || '';
        movieYear.value = movie.year;
        movieStatus.value = movie.status;
        movieRating.value = movie.rating || 0;

        formTitle.textContent = 'Edit Movie';
        submitBtn.textContent = 'Save Changes';
        cancelBtn.hidden = false;

        message.textContent = '';

        movieTitle.focus();

    } catch (error) {
        message.textContent = error.message;
    }
}

function resetForm() {
    movieForm.reset();

    editingId = null;

    formTitle.textContent = 'Add Movie';
    submitBtn.textContent = 'Add Movie';

    cancelBtn.hidden = true;
}

cancelBtn.addEventListener('click', () => {
    resetForm();
});

movieList.addEventListener('click', async (event) => {

    if (event.target.classList.contains('edit-button')) {
        const id = event.target.dataset.id;
        editMovie(id);
    }

    if (event.target.classList.contains('delete-button')) {
        const id = event.target.dataset.id;

        try {
            const response = await fetch(api + '/' + id, {
                method: 'DELETE'
            });

            if (!response.ok) {
                const result = await response.json();
                throw new Error(result.message);
            }

            message.textContent = 'Movie deleted successfully!';

            getMovies(searchInput.value.trim());

        } catch (error) {
            message.textContent = error.message;
        }
    }
});

getMovies();