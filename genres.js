let selectedGenres = [];

window.selectGenre = function(el){

    let genre = el.innerText;

    // check if already selected
    if(selectedGenres.includes(genre)){

        // ❌ remove selection
        selectedGenres = selectedGenres.filter(g => g !== genre);

        el.style.background = "#d4a373";
        el.style.color = "black";

    } else {

        // ✅ add selection
        selectedGenres.push(genre);

        el.style.background = "white";
        el.style.color = "black";
    }

    console.log("Selected Genres:", selectedGenres);
};

window.continueDashboard = function(){

    if(selectedGenres.length === 0){
        alert("Please select at least one genre");
        return;
    }

    localStorage.setItem("genre", JSON.stringify(selectedGenres));

    window.location.href = "dashboard.html";
};