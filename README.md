# Regulatory Document Explorer

A simple React application to explore regulatory documents, with bookmarking and filtering functionality. This project fetches data from the SEC EDGAR public API and allows users to browse, filter, and save important filings.

---

## Features

- Display a list of regulatory documents with:
  - **Title**
  - **Date**
  - **Agency**
  - **Document type**
- Detail view for a selected document
- Simple bookmarking system (saved in localStorage)
- Filtering by **form type** and **filing date**
- Responsive design for mobile and desktop

---

## Installation and Running the App

1. Clone the repository:

```bash
git clone git@github.com:mal-world/challenge.git

Install dependencies:
-cd challenge
-npm install

Start the development server:
-npm run dev

Open your browser and go to:
-http://localhost:5173



Architecture and Thought Process

Frontend Framework: React 
State Management: useState and useEffect hooks for component state

Component Structure:
Home.jsx → main page with document list, detail view, and bookmarks
DocumentList.jsx → displays list of documents
DocumentDetail.jsx → shows details of selected document
FilterBar.jsx → simple filtering inputs
BookmarkList.jsx → displays saved documents with remove option
CSS: Custom CSS (App.css) for styling without any frameworks


Regulatory Data Handling

-Data fetched from the SEC EDGAR API for a specific company (Apple Inc. as an example)
-SEC API endpoint format:

https://data.sec.gov/submissions/CIK0000320193.json


The JSON response contains recent filings:
-accessionNumber → unique ID for filing
-filingDate → date of submission
-form → form type (10-K, 8-K, etc.)
-primaryDocDescription → used as document title

Agency is hardcoded as "SEC" since the API only contains SEC data

Bookmarks are stored locally in the browser using localStorage for simplicity

