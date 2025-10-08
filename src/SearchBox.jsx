import React, { useState } from "react";

export default function SearchBox({ onSearch }) {
  const [q, setQ] = useState("");

  function submit(e) {
    e.preventDefault();
    onSearch(q);
  }

  return (
    <form className="search" onSubmit={submit}>
      <input
        type="search"
        placeholder="Search city (e.g. London, Dubai)"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
