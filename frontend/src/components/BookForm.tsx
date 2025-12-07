import { useState } from "react";

type BookFormData = {
  title: string;
  author: string;
  description?: string;
};

type BookFormProps = {
  onSubmit: (data: BookFormData) => void;
};

export default function BookForm({ onSubmit }: BookFormProps) {
  const [form, setForm] = useState<BookFormData>({
    title: "",
    author: "",
    description: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
      className="bg-white/40 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/40 max-w-md mx-auto space-y-4"
    >
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-4">
         Add New Book
      </h2>

      <input
        type="text"
        name="title"
        placeholder="Book Title"
        value={form.title}
        onChange={handleChange}
        className="w-full p-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-purple-300 transition"
        required
      />

      <input
        type="text"
        name="author"
        placeholder="Author Name"
        value={form.author}
        onChange={handleChange}
        className="w-full p-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-purple-300 transition"
        required
      />

      <textarea
        name="description"
        placeholder="Short Description"
        value={form.description}
        onChange={handleChange}
        className="w-full p-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-purple-300 transition"
        rows={4}
      />

      <button
        type="submit"
        className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-pink-500 text-white font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition-all"
      >
        Add Book
      </button>
    </form>
  );
}
