export default function Header() {
  return (
    <header className="w-full bg-gradient-to-r from-purple-600 via-pink-500 to-red-500 text-white py-4 shadow-lg">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-4">
        <h1 className="text-2xl font-bold tracking-wide drop-shadow-md">
           Library Dashboard
        </h1>
        <nav className="flex gap-6 text-lg font-medium opacity-90 hover:opacity-100 transition">
          <a href="/books" className="hover:text-yellow-300">Books</a>
          <a href="/authors" className="hover:text-yellow-300">Authors</a>
          <a href="/users" className="hover:text-yellow-300">Users</a>
        </nav>
      </div>
    </header>
  );
}
