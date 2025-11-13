import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import SavedNotes from "./pages/SavedNotes";
import BookDetails from "./pages/BookDetails";

function App() {
  return (
    <>
      <Navbar />

      <div className="container py-4">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <SearchBar />
                <BookList />
              </>
            }
          />
          <Route path="/saved" element={<SavedNotes />} />
          <Route path="/book/:id" element={<BookDetails />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
