import { useState, useContext } from "react";
import { BookContext } from "../context/BookContext";

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const { searchBooks } = useContext(BookContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    searchBooks(query);
    setQuery("");
  };

  return (
    <form className="d-flex justify-content-center my-4" onSubmit={handleSubmit}>
      <input
        className="form-control w-50 shadow-sm"
        placeholder="Search for a book..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button className="btn btn-primary ms-2 px-4">Search</button>
    </form>
  );
}
