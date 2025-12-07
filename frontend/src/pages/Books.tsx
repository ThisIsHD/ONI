import { useEffect, useState } from "react";
import Header from "../components/Header";
import BookList from "../components/BookList";
import BookForm from "../components/BookForm";

type Book = {
  id: number;
  title: string;
  author: string;
  description?: string;
};

export default function Books() {
  const [books, setBooks] = useState<Book[]>([]);

  useEffect(() => {
    // Fetch books from backend
    // Example placeholder
    setBooks([
      { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", description: "Classic novel" },
      { id: 2, title: "1984", author: "George Orwell" },
    ]);
  }, []);

  const handleAddBook = (book: Omit<Book, "id">) => {
    // Replace with API call
    setBooks((prev) => [...prev, { id: prev.length + 1, ...book }]);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-6xl mx-auto p-6 space-y-10">
        <BookForm onSubmit={handleAddBook} />
        <BookList books={books} />
      </div>
    </div>
  );
}
