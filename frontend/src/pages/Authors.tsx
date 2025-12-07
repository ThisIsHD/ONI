import { useEffect, useState } from "react";
import Header from "../components/Header";
import AuthorList from "../components/AuthorList";

type Author = {
  id: number;
  name: string;
  books?: number;
};

export default function Authors() {
  const [authors, setAuthors] = useState<Author[]>([]);

  useEffect(() => {
    // Placeholder data
    setAuthors([
      { id: 1, name: "J.K. Rowling", books: 7 },
      { id: 2, name: "George Orwell", books: 5 },
    ]);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-6xl mx-auto p-6">
        <AuthorList authors={authors} />
      </div>
    </div>
  );
}
