type Author = {
  id?: number;
  name: string;
  books?: number; 
};

type AuthorListProps = {
  authors?: Author[];
};

export default function AuthorList({ authors = [] }: AuthorListProps) {
  return (
    <div className="bg-white/30 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/40">
      <h2 className="text-2xl font-bold mb-4 text-gray-800"> Authors</h2>

      <ul className="space-y-4">
        {authors.map((author) => (
          <li
            key={author.id ?? author.name}
            className="p-4 bg-white rounded-xl shadow hover:shadow-lg transition border border-gray-200 flex justify-between"
          >
            <span className="font-medium">{author.name}</span>
            <span className="text-gray-600 text-sm">{author.books ?? 0} books</span>
          </li>
        ))}
      </ul>

      {authors.length === 0 && (
        <p className="text-gray-500 text-center py-10">No authors found.</p>
      )}
    </div>
  );
}

