import React from 'react'

const DocumentsList = ({ docs, onSelect }) => {
  if(!docs || docs.length === 0) { return <p>No documents found.</p>; } 

  return (
    <div>
      {/* Map through each document and create a card for it */}
      {docs.map((doc) => (
        <div
          key={doc.accession}
          className="card"
          onClick={() => onSelect(doc)}
        >
          {/* Display document title with a fallback if title is missing */}
          <h3>{doc.title || "Filing Document"}</h3>
          <p><strong>Date:</strong> {doc.filingDate}</p>
          <p><strong>Agency:</strong> SEC</p>
          <p><strong>Type:</strong> {doc.form}</p>
        </div>
      ))}
    </div>
  );
}

export default DocumentsList