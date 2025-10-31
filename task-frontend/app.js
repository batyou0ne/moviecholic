const MOVIES_URL = "/api/movies";
const movieForm = document.getElementById("movieForm");
const titleInput = document.getElementById("title");

const suggestionContainer = document.createElement("ul");
suggestionContainer.classList.add("suggestions");
movieForm.appendChild(suggestionContainer);

const movieList = document.createElement("ul");
movieList.classList.add("movie-list");
movieForm.appendChild(movieList);

titleInput.addEventListener("input", async (e) => {
    const query = e.target.value.trim();
    suggestionContainer.innerHTML = "";

    if (query.length < 3) return;

    try {
        const res = await fetch(`/api/suggest?query=${encodeURIComponent(query)}`);
        const suggestions = await res.json();

        suggestions.forEach(movie => {
            const li = document.createElement("li");
            const posterUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : "";
            li.innerHTML = `
                ${posterUrl ? `<img src="${posterUrl}" width="40" style="margin-right:5px;vertical-align:middle;">` : ""}
                <span>${movie.title} (${movie.release_date?.split("-")[0] || "N/A"})</span>
            `;

            li.addEventListener("click", async () => {
                titleInput.value = movie.title;
                suggestionContainer.innerHTML = "";

                await fetch(MOVIES_URL, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        title: movie.title,
                        year: movie.release_date?.split("-")[0] || "N/A",
                        genre: movie.genre_ids || [],
                        poster: posterUrl
                    })
                });

                fetchMovies();
            });

            suggestionContainer.appendChild(li);
        });
    } catch (err) {
        console.error("Autocomplete error:", err);
    }
});
movieForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const title = titleInput.value.trim();
    if (!title) return;

    try {
        const searchRes = await fetch(`/api/suggest?query=${encodeURIComponent(title)}`);
        const searchData = await searchRes.json();
        const movie = searchData[0];
        if (!movie) {
            alert("Movie not found");
            return;
        }

        const posterUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w200${movie.poster_path}` : "";
        await fetch(MOVIES_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                title: movie.title,
                year: movie.release_date?.split("-")[0] || "N/A",
                genre: movie.genre_ids || [],
                poster: posterUrl
            })
        });

        fetchMovies();
        movieForm.reset();
        suggestionContainer.innerHTML = "";
    } catch (err) {
        console.error("Error adding movie:", err);
    }
});

async function fetchMovies() {
    try {
        const res = await fetch(MOVIES_URL);
        const movies = await res.json();
        movieList.innerHTML = "";

        movies.forEach(movie => {
            const li = document.createElement("li");
            li.style.display = "flex";
            li.style.alignItems = "center";
            li.style.margin = "8px 0";
            li.innerHTML = `
                ${movie.poster ? `<img src="${movie.poster}" width="50" style="margin-right:10px;">` : ""}
                <span>${movie.title} (${movie.year})</span>
                <button style="margin-left:auto;">X</button>
            `;

            li.querySelector("button").addEventListener("click", async () => {
                await fetch(`${MOVIES_URL}/${movie._id}`, { method: "DELETE" });
                fetchMovies();
            });

            movieList.appendChild(li);
        });
    } catch (err) {
        console.error("Error fetching movies:", err);
    }
}

document.addEventListener("click", (e) => {
    if (!movieForm.contains(e.target)) {
        suggestionContainer.innerHTML = "";
    }
});

fetchMovies();
