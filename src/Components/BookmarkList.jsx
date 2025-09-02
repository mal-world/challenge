import React from 'react'

const BookmarkList = ( {bookmarks, onSelect,onRemove }) => {

  return (
    <div>
      {/* If there are no bookmarks yet, just show a message */}
      <h2>Bookmarked Documents</h2>
      {(!bookmarks || bookmarks.length === 0) ? (
        <p>No bookmarks yet.</p>
      ) : (
        bookmarks.map((doc) => (
          <div key={doc.accession} className="card">
            <h3>{doc.form}</h3>
            <p>Date: {doc.filingDate}</p>

            {/* Button to view details of this doc */}
            <button
              type="button"
              className="btn-blue"
              onClick={(e) => {
                e.stopPropagation(); // prevent any parent clicks
                onSelect(doc);
              }}
            >
              View
            </button>

            {/* Button to remove from bookmarks */}
            <button
              type="button"
              className="btn-red"
              onClick={(e) => {
                e.stopPropagation(); // make sure only remove runs
                onRemove(doc.accession);
              }}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default BookmarkList