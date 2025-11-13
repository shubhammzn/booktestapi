import { createContext, useState } from "react";
import axios from "axios";

export const BookContext = createContext();

export function BookProvider({ children }) {
  const [books, setBooks] = useState([]);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchBooks = async (query) => {
    try {
      setLoading(true);

      const res = await axios.get(
        `https://openlibrary.org/search.json?q=${query}`
      );

      setBooks(res.data.docs.slice(0, 20));
    } catch {
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  const addNote = (book) => {
    setNotes((prev) => [...prev, book]);
  };

  const removeNote = (key) => {
    setNotes((prev) => prev.filter((item) => item.key !== key));
  };

  return (
    <BookContext.Provider
      value={{ books, notes, loading, searchBooks, addNote, removeNote }}
    >
      {children}
    </BookContext.Provider>
  );
}
