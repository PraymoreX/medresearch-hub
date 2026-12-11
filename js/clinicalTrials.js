
import { fetchJSON } from "./api.js";

export async function searchClinicalTrials(query) {
  const url = new URL("https://clinicaltrials.gov/api/v2/studies");

  url.search = new URLSearchParams({
    "query.cond": query,
    pageSize: "12",
    format: "json"
  });

  const data = await fetchJSON(url);

  return data.studies || [];
}


export async function getClinicalTrialDetails(id) {
  const url = new URL(
    `https://clinicaltrials.gov/api/v2/studies/${encodeURIComponent(id)}`
  );

  return await fetchJSON(url);
}

