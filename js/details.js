
import { getPubMedArticleDetails } from "./pubmed.js";
import { getClinicalTrialDetails } from "./clinicalTrials.js";

const container = document.querySelector("#details-container");

function createElement(tag, className, content) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (content !== undefined) element.textContent = content;

  return element;
}

function addDetail(parent, heading, content) {
  parent.append(createElement("h2", "", heading));
  parent.append(createElement("p", "", content || "Information not available."));
}

function displayArticle(article) {
  container.replaceChildren();

  const title = article.title || "Untitled article";
  const authors = (article.authors || [])
    .map(author => author.name)
    .join(", ");

  container.append(createElement("span", "detail-meta", "RESEARCH ARTICLE"));
  container.append(createElement("h1", "", title));

  addDetail(container, "Authors", authors);
  addDetail(container, "Publication", article.fulljournalname || article.source);
  addDetail(container, "Publication Date", article.pubdate);
  addDetail(container, "Abstract", article.abstract);

  const link = createElement("a", "detail-link", "View Original on PubMed");
  link.href = `https://pubmed.ncbi.nlm.nih.gov/${encodeURIComponent(article.id)}/`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  container.append(link);
}

function displayTrial(study) {
  container.replaceChildren();

  const protocol = study.protocolSection || {};
  const identification = protocol.identificationModule || {};
  const status = protocol.statusModule || {};
  const description = protocol.descriptionModule || {};
  const design = protocol.designModule || {};

  const id = identification.nctId || "Unknown trial";
  const title = identification.briefTitle || "Untitled clinical trial";

  container.append(createElement("span", "detail-meta", "CLINICAL TRIAL"));
  container.append(createElement("h1", "", title));

  addDetail(container, "Trial ID", id);
  addDetail(container, "Official Title", identification.officialTitle);
  addDetail(container, "Study Status", status.overallStatus);
  addDetail(container, "Study Start Date", status.startDateStruct?.date);
  addDetail(container, "Study Completion Date", status.completionDateStruct?.date);
  addDetail(container, "Study Type", design.studyType);
  addDetail(container, "Study Summary", description.briefSummary);
  addDetail(container, "Detailed Description", description.detailedDescription);

  const link = createElement("a", "detail-link", "View Original on ClinicalTrials.gov");
  link.href = `https://clinicaltrials.gov/study/${encodeURIComponent(id)}`;
  link.target = "_blank";
  link.rel = "noopener noreferrer";

  container.append(link);
}

async function loadDetails() {
  const parameters = new URLSearchParams(window.location.search);
  const id = parameters.get("id");
  const type = parameters.get("type");

  if (!id || !["articles", "trials"].includes(type)) {
    throw new Error("Invalid research record. Return to the homepage and select a result.");
  }

  if (type === "articles") {
    const article = await getPubMedArticleDetails(id);
    displayArticle(article);
  } else {
    const trial = await getClinicalTrialDetails(id);
    displayTrial(trial);
  }
}

loadDetails().catch(error => {
  console.error(error);

  container.replaceChildren();

  container.append(
    createElement(
      "p",
      "error-message",
      error.message || "Unable to load research details. Please try again."
    )
  );
});
