
import { fetchJSON } from "./api.js";

const BASE_URL = "https://eutils.ncbi.nlm.nih.gov/entrez/eutils";

export async function searchPubMed(query) {
  const searchURL = new URL(`${BASE_URL}/esearch.fcgi`);

  searchURL.search = new URLSearchParams({
    db: "pubmed",
    term: query,
    retmax: "12",
    retmode: "json"
  });

  const searchData = await fetchJSON(searchURL);
  const ids = searchData.esearchresult.idlist;

  if (!ids.length) return [];

  const summaryURL = new URL(`${BASE_URL}/esummary.fcgi`);

  summaryURL.search = new URLSearchParams({
    db: "pubmed",
    id: ids.join(","),
    retmode: "json"
  });

  const summaryData = await fetchJSON(summaryURL);

  const articles = ids.map(id => ({
    id,
    ...summaryData.result[id]
  }));

  const abstractURL = new URL(`${BASE_URL}/efetch.fcgi`);

  abstractURL.search = new URLSearchParams({
    db: "pubmed",
    id: ids.join(","),
    rettype: "abstract",
    retmode: "xml"
  });

  const abstractResponse = await fetch(abstractURL);

  if (!abstractResponse.ok) {
    throw new Error("Unable to retrieve article abstracts.");
  }

  const xmlText = await abstractResponse.text();
  const parser = new DOMParser();
  const xml = parser.parseFromString(xmlText, "application/xml");

  const abstractMap = new Map();

  xml.querySelectorAll("PubmedArticle").forEach(article => {
    const id = article.querySelector("PMID")?.textContent;

    const abstract = Array.from(
      article.querySelectorAll("AbstractText")
    ).map(section => {
      const label = section.getAttribute("Label");
      const text = section.textContent.trim();

      return label ? `${label}: ${text}` : text;
    }).join("\n\n");

    if (id) {
      abstractMap.set(id, abstract || "Abstract not available.");
    }
  });

  return articles.map(article => ({
    ...article,
    abstract: abstractMap.get(article.id) || "Abstract not available."
  }));
}


export async function getPubMedArticleDetails(id) {
  const summaryURL = new URL(`${BASE_URL}/esummary.fcgi`);

  summaryURL.search = new URLSearchParams({
    db: "pubmed",
    id,
    retmode: "json"
  });

  const summaryData = await fetchJSON(summaryURL);
  const article = summaryData.result[id];

  if (!article) {
    throw new Error("Article not found.");
  }

  const abstractURL = new URL(`${BASE_URL}/efetch.fcgi`);

  abstractURL.search = new URLSearchParams({
    db: "pubmed",
    id,
    rettype: "abstract",
    retmode: "xml"
  });

  const response = await fetch(abstractURL);

  if (!response.ok) {
    throw new Error("Unable to retrieve article abstract.");
  }

  const xmlText = await response.text();
  const xml = new DOMParser().parseFromString(
    xmlText,
    "application/xml"
  );

  const abstract = Array.from(
    xml.querySelectorAll("AbstractText")
  ).map(section => {
    const label = section.getAttribute("Label");
    const text = section.textContent.trim();

    return label ? `${label}: ${text}` : text;
  }).join("\n\n");

  return {
    id,
    ...article,
    abstract: abstract || "Abstract not available."
  };
}
