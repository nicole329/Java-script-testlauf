const container = document.getElementById("articles");
const searchBtn = document.getElementById("searchBtn");
const loadMoreBtn = document.getElementById("loadMoreBtn");

let offset = 0;
const limit = 10;
let currentSearch = "";

async function loadArticles(search = "", append = false) {

  // neue API URL (v4)
  let url = `https://api.spaceflightnewsapi.net/v4/articles/?limit=${limit}&offset=${offset}`;

  // neue Suche
  if (search) {
    url += `&search=${search}`;
  }

  try {

    const response = await fetch(url);

    // JSON lesen
    const data = await response.json();

    // Artikel stehen in data.results
    const articles = data.results;

    if (!append) {
      container.innerHTML = "";
    }

    for (const article of articles) {

      const card = `
        <div class="article-card">
          <img src="${article.image_url}" alt="Artikel Bild">
          <div class="article-content">
            <h2>${article.title}</h2>
            <p><strong>Datum:</strong> ${new Date(article.published_at).toLocaleDateString()}</p>
            <p>${article.summary}</p>
            <a href="${article.url}" target="_blank">Artikel lesen →</a>
          </div>
        </div>
      `;
      container.innerHTML += card;
    }
    } catch (error) {
    console.error("Fehler beim Laden der Artikel:", error);
  }
}

searchBtn.addEventListener("click", () => {

  const searchValue = document.getElementById("searchInput").value;

  currentSearch = searchValue;
  offset = 0;

  loadArticles(currentSearch, false);

});

loadMoreBtn.addEventListener("click", () => {

  offset += limit;

  loadArticles(currentSearch, true);

});

loadArticles();

document.getElementById("searchInput").addEventListener("keypress", function(e){
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
