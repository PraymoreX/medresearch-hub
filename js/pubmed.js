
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

  return ids.map(id => ({
    id,
    ...summaryData.result[id]
  }));
}
