type Book = {
  id?: number;
  title: string;
  author: string;
  description?: string;
};

type BookListProps = {
  books?: Book[];
};

export default function BookList({ books = [] }: BookListProps) {
  return (
    <div className="bg-white/30 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/40">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">📘 Books</h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
          <div
            key={book.id ?? book.title}
            className="p-5 rounded-xl bg-white shadow-md hover:shadow-xl transition-all border border-gray-200 hover:scale-[1.02]"
          >
            <h3 className="text-xl font-semibold">{book.title}</h3>
            <p className="text-gray-600">Author: {book.author}</p>

            {book.description && (
              <p className="mt-2 text-sm text-gray-500 italic">
                {book.description}
              </p>
            )}
          </div>
        ))}
      </div>

      {books.length === 0 && (
        <p className="text-gray-500 text-center py-10">No books available.</p>
      )}
    </div>
  );
}

