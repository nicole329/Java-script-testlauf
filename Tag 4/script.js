const API_KEY = "jezza0jHlTx2ZcwOecyrtJMXhRVMiXnkqbTJ9391CAaFRW5urmZqjzGm";

const gallery = document.getElementById("gallery");
const button = document.getElementById("searchBtn");
const input = document.getElementById("searchInput");

// Funktion lädt Bilder
async function loadImages(searchTerm) {

gallery.innerHTML = "";

const url = `https://api.pexels.com/v1/search?query=${searchTerm}&per_page=6`;

const response = await fetch(url, {
headers: {
Authorization: API_KEY
}
});

const data = await response.json();

// Bilder anzeigen
data.photos.forEach(photo => {

const img = document.createElement("img");
img.src = photo.src.medium;

gallery.appendChild(img);

});

}

// Button klick
button.addEventListener("click", function(){

const searchTerm = input.value;

if(searchTerm){
loadImages(searchTerm);
}

});