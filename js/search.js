
import { searchPubMed } from "./pubmed.js";
import { searchClinicalTrials } from "./clinicalTrials.js";
import { renderResults, showMessage } from "./render.js";
import {
  saveRecentSearch,
  getRecentSearches,
  clearRecentSearches
} from "./storage.js";

const form = document.querySelector("#search-form");
const input = document.querySelector("#search-input");
const resultsSection = document.querySelector("#results-section");
const resultsTitle = document.querySelector("#results-title");
const searchButton = document.querySelector("#search-button");

const recentSection = document.querySelector("#recent-searches-section");
const recentList = document.querySelector("#recent-searches-list");
const clearHistoryButton = document.querySelector("#clear-history");

function displayRecentSearches() {
  const searches = getRecentSearches();

  recentList.replaceChildren();
  recentSection.hidden = searches.length === 0;

  searches.forEach(query => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "recent-search-item";
    button.textContent = query;

    button.addEventListener("click", () => {
      input.value = query;

      const type = document.querySelector(
        'input[name="source"]:checked'
      ).value;

      performSearch(query, type);
    });

    recentList.append(button);
  });
}

export async function performSearch(query, type) {
  query = query.trim();

  if (!query) return;

  resultsSection.hidden = false;
  resultsSection.scrollIntoView({ behavior: "smooth" });

  resultsTitle.textContent = type === "articles"
    ? `Articles about ${query}`
    : `Clinical trials about ${query}`;

  searchButton.disabled = true;
  searchButton.textContent = "Searching...";
  showMessage("Searching scientific databases...");

  try {
    const results = type === "articles"
      ? await searchPubMed(query)
      : await searchClinicalTrials(query);

    renderResults(results, type);

    saveRecentSearch(query);
    displayRecentSearches();

  } catch (error) {
    console.error(error);

    showMessage(
      "We couldn't retrieve the results. Please try again.",
      "error-message"
    );

  } finally {
    searchButton.disabled = false;
    searchButton.textContent = "Search";
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();

  const type = document.querySelector(
    'input[name="source"]:checked'
  ).value;

  performSearch(input.value, type);
});

document.querySelectorAll(".topic-button").forEach(button => {
  button.addEventListener("click", () => {
    input.value = button.dataset.topic;

    const type = document.querySelector(
      'input[name="source"]:checked'
    ).value;

    performSearch(input.value, type);
  });
});

document.querySelector("#clear-results").addEventListener("click", () => {
  resultsSection.hidden = true;
  document.querySelector("#results-container").replaceChildren();
  input.focus();
});

clearHistoryButton.addEventListener("click", () => {
  clearRecentSearches();
  displayRecentSearches();
});

displayRecentSearches();
