import React, { useState } from 'react'

const FilberBar = ({ onFilter }) => {
  const [formType, setFormType] = useState("");
  const [date, setDate] = useState("");

  function handleFilter() {
    onFilter({ formType, date });
  }

  return (
    <div className="card" style={{ marginBottom: "20px" }}>
      <h3>Filter Documents</h3>

      {/* Input for filtering by form type */}
      <div style={{ marginTop: "10px" }}>
        <label>Form Type: </label>
        <input 
          type="text" 
          value={formType} 
          onChange={(e) => setFormType(e.target.value)} 
          placeholder="e.g. 10-K, 8-K"
          style={{ marginLeft: "5px", padding: "4px" }}
        />
      </div>

      {/* Input for filtering by date */}
      <div style={{ marginTop: "10px" }}>
        <label>Date: </label>
        <input 
          type="date" 
          value={date} 
          onChange={(e) => setDate(e.target.value)} 
          style={{ marginLeft: "5px", padding: "4px" }}
        />
      </div>

      {/* Button to apply the selected filters */}
      <button 
        className="btn btn-blue" 
        style={{ marginTop: "10px" }}
        onClick={handleFilter}
      >
        Apply Filters
      </button>
    </div>
  );
}

export default FilberBar