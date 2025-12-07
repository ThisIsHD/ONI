import { useEffect, useState } from "react";
import Header from "../components/Header";

type BorrowedBook = {
  id: number;
  title: string;
  author: string;
  borrowedDate: string;
  dueDate: string;
};

export default function UserBorrows() {
  const [borrowedBooks, setBorrowedBooks] = useState<BorrowedBook[]>([]);

  useEffect(() => {
    // Placeholder data
    setBorrowedBooks([
      { id: 1, title: "1984", author: "George Orwell", borrowedDate: "2025-12-01", dueDate: "2025-12-21" },
      { id: 2, title: "The Great Gatsby", author: "F. Scott Fitzgerald", borrowedDate: "2025-12-03", dueDate: "2025-12-23" },
    ]);
  }, []);

  const handleReturn = (id: number) => {
    setBorrowedBooks((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-6xl mx-auto p-6">
        <h2 className="text-2xl font-bold mb-6">📚 My Borrowed Books</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {borrowedBooks.map((book) => (
            <div key={book.id} className="p-5 bg-white rounded-xl shadow hover:shadow-lg transition border border-gray-200 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-semibold">{book.title}</h3>
                <p className="text-gray-600">Author: {book.author}</p>
                <p className="text-gray-500 text-sm mt-1">
                  Borrowed: {book.borrowedDate} | Due: {book.dueDate}
                </p>
              </div>
              <button
                onClick={() => handleReturn(book.id)}
                className="mt-4 py-2 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-600 transition"
              >
                Return
              </button>
            </div>
          ))}
          {borrowedBooks.length === 0 && <p className="text-gray-500 col-span-full text-center">No borrowed books.</p>}
        </div>
      </div>
    </div>
  );
}
