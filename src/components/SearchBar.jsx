import React from "react";

const SearchBar = ({ setQuery, fetchNASAData }) => {
  return (
    <div className="search-container">

      <input
        type="text"
        className="search-input"
        placeholder="Search space images (Ex: Mars, Nebula, Apollo)"
        onChange={(e) => setQuery(e.target.value)}
      />

      <button className="search-btn" onClick={fetchNASAData}>
        Search
      </button>

    </div>
  );
};

export default SearchBar;
