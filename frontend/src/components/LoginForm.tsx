import { useState } from "react";

type LoginFormProps = {
  onLogin: (data: { email: string; password: string }) => void;
};

export default function LoginForm({ onLogin }: LoginFormProps) {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="max-w-md mx-auto bg-white/40 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/40">
      <h2 className="text-3xl font-extrabold text-center text-gray-800 mb-6">
         Welcome Back
      </h2>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          onLogin(form);
        }}
        className="space-y-5"
      >
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-300 transition"
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-3 rounded-xl border border-gray-300 focus:ring-4 focus:ring-blue-300 transition"
          required
        />

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold shadow-lg hover:scale-[1.03] transition-all"
        >
          Login
        </button>
      </form>
    </div>
  );
}

