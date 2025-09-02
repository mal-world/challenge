import React, { useState } from 'react'

const DocumentsDetail = ({ doc, onBookmark }) => {
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  if(!doc) return <p>Select a document to view details.</p>

  return (
    <div className="card">
      <h2>{doc.form}</h2>
      <p>Date: {doc.filingDate}</p>

      <button className="btn btn-blue" onClick={() => onBookmark(doc)}>
        Bookmark
      </button>
    </div>
  );
}

export default DocumentsDetail