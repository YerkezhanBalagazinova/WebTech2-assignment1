const api = "/api/movies";
const form = document.getElementById("movieForm");
const title = document.getElementById("movieTitle");
const genre = document.getElementById("movieGenre");
const year = document.getElementById("movieYear");
const statusInput = document.getElementById("movieStatus");
const rating = document.getElementById("movieRating");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const search = document.getElementById("searchInput");
const list = document.getElementById("movieList");
const message = document.getElementById("message");


let editingId = null;

async function request(url, options) {
    const response = await fetch(url, options);
 
    if (response.status === 204) return;
    const data = await response.json();
    if (!response.ok) throw new Error(response.status + " — " + data.message);
    return data;
}

async function getMovies() {
    try {
        const query = search.value.trim();
        let url = api;
        if (query) {
            url = api + "?search=" + encodeURIComponent(query);
        }
        const movies = await request(url);
        displayMovies(movies);
    } catch (error) {
        message.textContent = error.message;
    }
}

function displayMovies(movies) {
    list.replaceChildren();
    if (movies.length === 0) list.textContent = "No movies found.";

    movies.forEach(function(movie) {
        const card = document.createElement("article");
        card.className = "movie-card";
        card.innerHTML = `
            <h3></h3>
            <p class="details"></p>
            <span class="status"></span>
            <p class="rating"></p>
            <div class="actions">
                <button class="edit-button">Edit</button>
                <button class="delete-button">Delete</button>
            </div>`;

        card.querySelector("h3").textContent = movie.title;
        card.querySelector(".details").textContent = movie.genre + " · " + movie.year;
        card.querySelector(".rating").textContent = "Rating: " + movie.rating + "/10";
        const badge = card.querySelector(".status");
        badge.textContent = movie.status;
        badge.classList.add(movie.status);
        card.querySelector(".edit-button").onclick = () => editMovie(movie.id);
        card.querySelector(".delete-button").onclick = () => deleteMovie(movie.id);
        list.appendChild(card);
    });
}

form.onsubmit = async function(event) {
    event.preventDefault();
    const movie = {
        title: title.value.trim(),
        genre: genre.value.trim(),
        year: Number(year.value),
        status: statusInput.value,
        rating: Number(rating.value)
    };

    let method = "POST";
    let url = api;
    if (editingId !== null) {
        method = "PUT";
        url = api + "/" + editingId;
    }
    submitBtn.disabled = true;
    try {
        await request(url, {
            method: method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(movie)
        });
        resetForm();
        search.value = "";
        message.textContent = "Movie saved successfully!";
        await getMovies();
    } catch (error) {
        message.textContent = error.message;
    } finally {
        submitBtn.disabled = false;
    }
};

async function editMovie(id) {
    try {
        const movie = await request(api + "/" + id);
        editingId = movie.id;
        title.value = movie.title;
        genre.value = movie.genre;
        year.value = movie.year;
        statusInput.value = movie.status;
        rating.value = movie.rating;
        formTitle.textContent = "Edit Movie";
        submitBtn.textContent = "Save Changes";
        cancelBtn.hidden = false;
        message.textContent = "";
        title.focus();
    } catch (error) {
        message.textContent = error.message;
    }
}

function resetForm() {
    form.reset();
    editingId = null;
    formTitle.textContent = "Add Movie";
    submitBtn.textContent = "Add Movie";
    cancelBtn.hidden = true;
    message.textContent = "";
}

async function deleteMovie(id) {
    try {
        await request(api + "/" + id, { method: "DELETE" });
        if (editingId === id) resetForm();
        message.textContent = "Movie deleted successfully!";
        await getMovies();
    } catch (error) {
        message.textContent = error.message;
    }
}

cancelBtn.onclick = resetForm;
document.getElementById("searchForm").onsubmit = function(event) {
    event.preventDefault();
    message.textContent = "";
    getMovies();
};
document.getElementById("showAllButton").onclick = function() {
    search.value = "";
    message.textContent = "";
    getMovies();
};

getMovies();
