// src/components/BookList.jsx
import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import Loader from "./Loader";
import { Link } from "react-router-dom";

export default function BookList() {
  const { books, loading, addNote } = useContext(BookContext);

  if (loading) return <Loader />;

  if (books.length === 0)
    return (
      <h5 className="text-center mt-4 text-muted">
        Search a book to get started 📖
      </h5>
    );

  const getCoverImage = (id) =>
    id
      ? `https://covers.openlibrary.org/b/id/${id}-M.jpg`
      : "https://via.placeholder.com/150x200?text=No+Image";

  return (
    <div className="row g-4">
      {books.map((book) => {

        // ⭐ Prefer EDITION KEY → but fallback to WORK KEY
        let editionId = book.edition_key?.[0];

        if (!editionId) {
          // fallback to work key
          editionId = book.key.replace("/", ""); // "works/OLxxxxW"
        }

        return (
          <div className="col-md-4" key={editionId}>
            <div className="card shadow-sm h-100 border-0"
              style={{ borderRadius: "12px", overflow: "hidden" }}>

              <Link to={`/book/${editionId}`}>
                <img
                  src={getCoverImage(book.cover_i)}
                  alt={book.title}
                  className="card-img-top"
                  style={{
                    height: "300px",
                    objectFit: "cover",
                  }}
                />
              </Link>

              <div className="card-body d-flex flex-column">
                <Link to={`/book/${editionId}`} className="text-decoration-none mb-1">
                  <h5 className="fw-bold text-dark">{book.title}</h5>
                </Link>

                <p className="text-muted mb-2">
                  {book.author_name?.[0] || "Unknown Author"}
                </p>

                <button
                  className="btn btn-success mt-auto rounded-pill shadow-sm"
                  onClick={() => addNote(book)}
                >
                  + Save to Notes
                </button>
              </div>

            </div>
          </div>
        );
      })}
    </div>
  );
}
