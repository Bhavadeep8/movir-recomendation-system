console.log("Dashboard Loaded - FILTER MODE");

let movies = [];

// =====================
// LOAD MOVIES
// =====================
fetch("data/movies.json")
.then(res => res.json())
.then(data => {

    movies = data || [];

    renderRecommended();
    renderLatest();

})
.catch(err => console.error("Movie load error:", err));


// =====================
// GET USER PREFERENCES
// =====================
function getUserLanguage(){
    return localStorage.getItem("language");
}

function getUserGenres(){
    let g = localStorage.getItem("genre");
    return g ? JSON.parse(g) : [];
}


// =====================
// FILTER LOGIC
// =====================
function isMatch(movie){

    const lang = getUserLanguage();
    const genres = getUserGenres();

    let langMatch = true;
    let genreMatch = true;

    // LANGUAGE FILTER
    if(lang && lang !== ""){
        langMatch = movie.language === lang;
    }

    // GENRE FILTER (movie.genre contains "Action, Drama")
    if(genres.length > 0){
        genreMatch = genres.some(g =>
            movie.genre.toLowerCase().includes(g.toLowerCase())
        );
    }

    return langMatch && genreMatch;
}


// =====================
// SAFE IMAGE
// =====================
function safeImage(path){
    return encodeURI(path);
}


// =====================
// OPEN MOVIE PAGE
// =====================
function openMovie(movie){
    localStorage.setItem("selectedMovie", JSON.stringify(movie));
    window.location.href = "movie.html";
}


// =====================
// CREATE CARD
// =====================
function createCard(movie){

    const card = document.createElement("div");
    card.className = "movie-card";

    card.innerHTML = `
        <img src="${safeImage(movie.image)}">
        <div class="movie-title">${movie.title}</div>
        <div class="rating">⭐ ${movie.rating}</div>
    `;

    card.onclick = () => openMovie(movie);

    return card;
}


// =====================
// RECOMMENDED (FILTERED)
// =====================
function renderRecommended(){

    const container = document.getElementById("recommendedContainer");
    container.innerHTML = "";

    let filtered = movies.filter(isMatch);

    if(filtered.length === 0){
        container.innerHTML = "<p>No recommended movies found</p>";
        return;
    }

    filtered.forEach(m => {
        container.appendChild(createCard(m));
    });
}


// =====================
// LATEST (FILTERED)
// =====================
function renderLatest(){

    const container = document.getElementById("latestContainer");
    container.innerHTML = "";

    let filtered = movies.filter(isMatch).slice(-10);

    if(filtered.length === 0){
        container.innerHTML = "<p>No latest movies found</p>";
        return;
    }

    filtered.forEach(m => {
        container.appendChild(createCard(m));
    });
}