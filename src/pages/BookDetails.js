import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

export default function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  const getCoverImage = (coverId) =>
    coverId
      ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
      : "https://via.placeholder.com/300x400?text=No+Image";

  useEffect(() => {
    async function fetchDetails() {
      try {
        let url;

        // ⭐ If id is edition (OLxxxxM)
        if (id.startsWith("OL") && id.endsWith("M")) {
          url = `https://openlibrary.org/books/${id}.json`;
        } else {
          // ⭐ Otherwise treat as work ID (works/OLxxxxW)
          url = `https://openlibrary.org/${id}.json`;
        }

        const res = await axios.get(url);
        setBook(res.data);
      } catch (err) {
        console.error("Error loading book details:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDetails();
  }, [id]);

  if (loading)
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div
          className="spinner-border text-primary"
          style={{ width: "3rem", height: "3rem" }}
        ></div>
      </div>
    );

  if (!book)
    return <h3 className="text-center mt-5 text-danger">Book Not Found!</h3>;

  return (
    <div className="container py-5">
      <div className="card shadow-lg border-0 p-4" style={{ borderRadius: "16px" }}>
        <div className="row">
          
          <div className="col-md-4 text-center">
            <img
              src={getCoverImage(book.covers?.[0])}
              alt={book.title}
              className="img-fluid rounded shadow-sm"
            />
          </div>

          <div className="col-md-8">
            <h2 className="fw-bold">{book.title}</h2>

            <p className="text-secondary mt-3">
              {book.description?.value ||
                book.description ||
                "No description available."}
            </p>

            <p className="mt-3">
              <strong>📅 Published:</strong> {book.publish_date || "N/A"}
            </p>

            <p>
              <strong>🏷 Subjects:</strong>{" "}
              {book.subjects?.slice(0, 8).join(", ") || "N/A"}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}
