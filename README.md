# Movie Watchlist

## About the Project

Movie Watchlist is a simple movie watchlist web application that allows users to manage their personal movie collection. Users can add movies, view movie details, search by title, edit information, and delete movies.

## Team Members

| Name | Student ID | Group | GitHub |
|---|---|---|---|
| Bekbolatkyzy Kuralay | 254822 | SE-2527 | BekbolatkyzyKuralay |
| Yerkezhan Balagazinova | 251395 | SE-2527 | YerkezhanBalagazinova |

**Team Leader:** Yerkezhan Balagazinova

**GitHub Repository:** https://github.com/YerkezhanBalagazinova/WebTech2-assignment1

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js 5
- REST API

## Project Structure

```text
CineTrack/
│
├── client/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── server/
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── routes/
│   │   │   └── movieRoutes.js
│   │   ├── controllers/
│   │   │   └── movieController.js
│   │   ├── models/
│   │   │   └── movieModel.js
│   │   └── middleware/
│   │       ├── logger.js
│   │       └── validateId.js
│   │
│   ├── package.json
│   ├── package-lock.json
│   └── README.md
│
└── .gitignore
```

### Folder Description

- **client/** – Contains the frontend files (HTML, CSS and JavaScript).
- **server/src/** – Contains the Express application.
- **routes/** – Defines API endpoints and connects them to controllers.
- **controllers/** – Handles requests, validates input and sends responses.
- **models/** – Stores movie data in an array and contains functions for managing movies.
- **middleware/** – Contains the request logger and ID validation middleware.
- **app.js** – Configures Express, middleware, routes and error handlers.
- **server.js** – Starts the server.

## Installation and Running

### Requirements

- Node.js 26.x (tested with Node.js 26.15.0)
- npm

### 1. Open the server folder

```bash
cd server
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Start the development server

```bash
npm run dev
```

To start the server without watch mode:

```bash
npm start
```

The application runs on:

```text
http://localhost:3000
```

The port can also be configured using the `PORT` environment variable.

Open the application in your browser:

```text
http://localhost:3000
```

## API Endpoints

Base URL: `/api/movies`

| Method | Endpoint | Description | Success Code |
|---|---|---|---|
| GET | `/api/movies` | Get all movies | 200 |
| GET | `/api/movies/:id` | Get a movie by ID | 200 |
| POST | `/api/movies` | Add a new movie | 201 |
| PUT | `/api/movies/:id` | Update a movie | 200 |
| DELETE | `/api/movies/:id` | Delete a movie | 204 |

### Query Parameters

The GET all movies endpoint supports:

- `search` – Search movies by title.
- `status` – Filter movies by status.

Example:

```text
GET /api/movies?search=interstellar
GET /api/movies?status=Watched
```

### Request Body

POST and PUT requests use JSON.

Example:

```json
{
    "title": "Avatar",
    "genre": "Fantasy",
    "year": 2009,
    "status": "Planned",
    "rating": 8
}
```

Required fields:

- `title` – Non-empty string.
- `year` – Integer, at least 1888.
- `status` – Planned, Watching or Watched.

Genre and rating are optional.

### Error Responses

| Status Code | Description |
|---|---|
| 400 | Invalid ID or incorrect input data |
| 404 | Movie or route not found |
| 500 | Internal server error |

## Example Request

Add a new movie using curl:

```bash
curl -X POST http://localhost:3000/api/movies \
-H "Content-Type: application/json" \
-d '{"title":"Avatar","genre":"Fantasy","year":2009,"status":"Planned","rating":8}'
```

Example response:

```json
{
    "id": 5,
    "title": "Avatar",
    "genre": "Fantasy",
    "year": 2009,
    "status": "Planned",
    "rating": 8
}
```

## Data Storage

CineTrack currently uses an in-memory JavaScript array to store movie information. No external database is required.

Movie changes are temporary and reset when the server restarts.

## Main Features

- View all movies.
- Search movies by title.
- Filter movies by status through the API.
- Add new movies.
- Edit existing movies.
- Delete movies.
- Validate movie information.
- Handle invalid requests and missing movies.
- Display movie information using a card-based interface.