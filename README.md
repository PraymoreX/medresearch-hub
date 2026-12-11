# MedResearch Hub

## Discover Research. Advance Knowledge.

MedResearch Hub is a medical research discovery web application that helps medical students, healthcare professionals, and researchers explore scientific publications and clinical trials from trusted databases.

## Features

- **Research Article Search:** Search medical publications using the PubMed database.
- **Clinical Trial Search:** Discover clinical studies using the ClinicalTrials.gov API.
- **Detailed Research Views:** View article abstracts, publication information, trial status, and study summaries.
- **Favorites:** Save and remove interesting research articles and clinical trials.
- **Recent Search History:** Revisit previous searches and clear search history.
- **Responsive Design:** Access the application on desktop and mobile devices.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES Modules)
- Browser Local Storage
- PubMed E-utilities API
- ClinicalTrials.gov API v2
- ESLint

## APIs

**PubMed E-utilities**

Used to search medical publications and retrieve article metadata and abstracts.

https://www.ncbi.nlm.nih.gov/books/NBK25501/

**ClinicalTrials.gov API v2**

Used to search clinical trials and retrieve detailed study information.

https://clinicaltrials.gov/data-api/api

## Project Structure

```text
medresearch-hub/
│
├── index.html
├── favorites.html
├── details.html
├── css/
│   ├── styles.css
│   └── animations.css
│
├── js/
│   ├── api.js
│   ├── pubmed.js
│   ├── clinicalTrials.js
│   ├── search.js
│   ├── favorites.js
│   ├── storage.js
│   ├── render.js
│   ├── navigation.js
│   ├── details.js
│   └── main.js
│
├── package.json
├── package-lock.json
├── eslint.config.js
└── README.md
```

## Getting Started

1. Clone the repository:

   `git clone https://github.com/PraymoreX/medresearch-hub.git`

2. Open the project folder in Visual Studio Code.

3. Install development dependencies:

   `npm install`

4. Run ESLint:

   `npm run lint`

5. Launch `index.html` using a local development server such as VS Code Live Server.

## Live Application

https://praymorex.github.io/medresearch-hub/

## Source Code

https://github.com/PraymoreX/medresearch-hub

## Author

Praymore Kwabena Omeni

Developed as a web development project for BYU-Idaho.

## License

This project is licensed under the MIT License.