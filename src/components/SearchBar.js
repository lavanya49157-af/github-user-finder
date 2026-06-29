import React from 'react';

function SearchBar({
  username,
  setUsername
}) {

  return (
    <input
      type="text"
      className="search-input"
      placeholder="Enter GitHub username"
      value={username}
      onChange={(e) =>
        setUsername(e.target.value)
      }
    />
  );
}

export default SearchBar;