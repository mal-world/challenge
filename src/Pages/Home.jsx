import React, { useEffect, useState } from "react";
import DocumentsDetail from "../Components/DocumentsDetail";
import DocumentsList from "../Components/DocumentsList";
import FilberBar from "../Components/FilberBar";
import BookmarkList from "../Components/BookmarkList";


export default function Home() {
  const [docs, setDocs] = useState([]);
  const [filteredDocs, setFilteredDocs] = useState([]);
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [bookmarks, setBookmarks] = useState(
    JSON.parse(localStorage.getItem("bookmarks")) || []
  );
  const [loading, setLoading] = useState(true);

  // Fetch documents from SEC (Apple filings as example)
  useEffect(() => {
    async function loadDocs() {
      try {
        const response = await fetch(
          "https://data.sec.gov/submissions/CIK0000320193.json"
        );
        const data = await response.json();

        const recent = data.filings?.recent || {};
        const formatted = (recent.accessionNumber || []).map((acc, i) => ({
          accession: acc,
          filingDate: recent.filingDate?.[i] || "",
          form: recent.form?.[i] || "",
          title: recent.primaryDocDescription?.[i] || "Filing Document",
          agency: "SEC", // Hardcoded since this API is SEC
        }));

        setDocs(formatted);
        setFilteredDocs(formatted);
      } catch (err) {
        console.error("Error loading docs", err);
      } finally {
        setLoading(false);
      }
    }

    loadDocs();
  }, []);

  // Bookmark a document
  const handleBookmark = (doc) => {
    const exists = bookmarks.some((b) => b.accession === doc.accession);
    if (exists) return;

    const updated = [...bookmarks, doc];
    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  };

  // Remove bookmark
  const handleRemoveBookmark = (accession) => {
    const updated = bookmarks.filter((b) => b.accession !== accession);
    setBookmarks(updated);
    localStorage.setItem("bookmarks", JSON.stringify(updated));
  };

  // Filter documents
  const handleFilter = ({ formType, date }) => {
    let results = docs;

    if (formType) {
      results = results.filter((d) =>
        (d.form || "").toLowerCase().includes(formType.toLowerCase())
      );
    }

    if (date) {
      results = results.filter((d) => d.filingDate === date);
    }

    setFilteredDocs(results);
  };

  if (loading) return <p>Loading documents...</p>;

  return (
    <div className="container">
      {/* Left side: document list */}
      <div>
        <h1>Documents</h1>
        <FilberBar onFilter={handleFilter} />
        <DocumentsList docs={filteredDocs} onSelect={setSelectedDoc} />
      </div>

      {/* Right side: details + bookmarks */}
      <div>
        <h1>Details</h1>
        <DocumentsDetail doc={selectedDoc} onBookmark={handleBookmark} />

        <div style={{ marginTop: "20px" }}>
          <BookmarkList
            bookmarks={bookmarks}
            onSelect={setSelectedDoc}
            onRemove={handleRemoveBookmark}
          />
        </div>
      </div>
    </div>
  );
}
