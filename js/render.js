
import { saveFavorite } from "./storage.js";

const container = document.querySelector("#results-container");
const count = document.querySelector("#results-count");

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

export function renderResults(items, type) {
  container.replaceChildren();
  count.textContent = `${items.length} result(s) found`;

  if (!items.length) {
    container.innerHTML = '<p class="empty-message">No results found. Try another search.</p>';
    return;
  }

  items.forEach(item => {
    const article = type === "articles";
    const id = article ? item.id : item.protocolSection?.identificationModule?.nctId;
    const title = article
      ? item.title
      : item.protocolSection?.identificationModule?.briefTitle;

    const authors = article
      ? (item.authors || []).slice(0, 3).map(author => author.name).join(", ")
      : item.protocolSection?.statusModule?.overallStatus || "Status unavailable";

    const description = article
      ? item.source || "PubMed publication"
      : item.protocolSection?.descriptionModule?.briefSummary || "No summary available.";

    const link = article
      ? `https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(id)}/`
      : `https://clinicaltrials.gov/study/${encodeURIComponent(id)}`;

    const card = document.createElement("article");
    card.className = "result-card";

    card.innerHTML = `
      <div class="result-meta">${article ? "RESEARCH ARTICLE" : "CLINICAL TRIAL"}</div>
      <h3>
            <a href="details.html?id=${encodeURIComponent(id)}&type=${article ? "articles" : "trials"}">
            ${escapeHTML(title || "Untitled record")}
            </a>
      </h3>
      <p>${escapeHTML(authors)}</p>
      <p>${escapeHTML(description)}</p>
      <div class="card-actions">
        <a class="view-link" href="${link}" target="_blank" rel="noopener noreferrer">
          View Original
        </a>
        <button class="save-button" type="button">♡ Save</button>
      </div>
    `;

    card.querySelector(".save-button").addEventListener("click", event => {
      const saved = saveFavorite({
        id,
        title,
        type,
        source: article ? "PubMed" : "ClinicalTrials.gov",
        link
      });

      event.currentTarget.textContent = saved ? "✓ Saved" : "Already saved";
      event.currentTarget.disabled = true;
    });

    container.append(card);
  });
}

export function showMessage(message, className = "loading-message") {
  container.innerHTML = "";
  const paragraph = document.createElement("p");
  paragraph.className = className;
  paragraph.textContent = message;
  container.append(paragraph);
}
