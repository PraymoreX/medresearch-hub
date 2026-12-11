
import { getFavorites, removeFavorite } from "./storage.js";

const favoritesContainer = document.querySelector("#favorites-container");
const favoritesCount = document.querySelector("#favorites-count");

function displayFavorites() {
  const favorites = getFavorites();

  favoritesCount.textContent = `${favorites.length} saved ${
    favorites.length === 1 ? "item" : "items"
  }`;

  if (favorites.length === 0) {
    favoritesContainer.innerHTML = `
      <div class="empty-state">
        <h3>No saved research yet</h3>
        <p>Search for articles or clinical trials and save the ones you find useful.</p>
        <a href="index.html" class="btn btn-primary">Explore Research</a>
      </div>
    `;
    return;
  }

  favoritesContainer.replaceChildren();

  favorites.forEach(item => {
    const card = document.createElement("article");
    card.className = "result-card";

    const title = document.createElement("h3");
    title.textContent = item.title || "Untitled record";

    const meta = document.createElement("p");
    meta.className = "result-meta";
    meta.textContent = item.type === "articles"
      ? "RESEARCH ARTICLE"
      : "CLINICAL TRIAL";

    const source = document.createElement("p");
    source.textContent = `Source: ${item.source}`;

    const actions = document.createElement("div");
    actions.className = "card-actions";

    const viewLink = document.createElement("a");
    viewLink.className = "view-link";
    viewLink.href = item.link;
    viewLink.target = "_blank";
    viewLink.rel = "noopener noreferrer";
    viewLink.textContent = "View Original";

    const removeButton = document.createElement("button");
    removeButton.className = "save-button remove-favorite";
    removeButton.type = "button";
    removeButton.textContent = "Remove";

    removeButton.addEventListener("click", () => {
      removeFavorite(item.id, item.type);
      displayFavorites();
    });

    actions.append(viewLink, removeButton);
    card.append(meta, title, source, actions);
    favoritesContainer.append(card);
  });
}

displayFavorites();
