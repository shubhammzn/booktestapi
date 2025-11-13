import { useContext } from "react";
import { BookContext } from "../context/BookContext";
import { Link } from "react-router-dom";

export default function SavedNotes() {
  const { notes, removeNote } = useContext(BookContext);

  if (notes.length === 0)
    return <h5 className="text-center mt-5 text-muted">No saved notes yet 🗒️</h5>;

  const getCoverImage = (id) =>
    id
      ? `https://covers.openlibrary.org/b/id/${id}-M.jpg`
      : "https://via.placeholder.com/150x200?text=No+Image";

  return (
    <div className="container">
      <h3 className="fw-bold mb-3">📌 Saved Notes</h3>

      <div className="row g-4">
        {notes.map((book) => (
          <div className="col-md-4" key={book.key}>
            <div className="card shadow-sm p-3">
              <img src={getCoverImage(book.cover_i)} className="card-img-top" alt="" />

              <Link to={`/book/${book.key}`} className="text-decoration-none">
                <h5 className="mt-2 fw-bold text-dark">{book.title}</h5>
              </Link>

              <button
                className="btn btn-outline-danger mt-3"
                onClick={() => removeNote(book.key)}
              >
                Remove ❌
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
