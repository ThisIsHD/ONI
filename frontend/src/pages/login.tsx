import { useState } from "react";
import LoginForm from "../components/LoginForm";
import { useNavigate } from "react-router-dom"; 

export default function Login() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (data: { email: string; password: string }) => {
    setLoading(true);
    setError("");
    try {
      // Replace with your API call
      // const res = await fetch("/api/auth/login", { method: "POST", body: JSON.stringify(data) });
      // const result = await res.json();
      const result = { token: "fake-jwt-token" }; // placeholder

      localStorage.setItem("token", result.token);
      navigate("/books");
    } catch (err: any) {
      setError("Login failed. Please check credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-500 via-pink-500 to-red-500 flex items-center justify-center">
      <LoginForm onLogin={handleLogin} />
      {loading && <p className="absolute bottom-10 text-white animate-pulse">Logging in...</p>}
      {error && <p className="absolute bottom-10 text-red-300 font-semibold">{error}</p>}
    </div>
  );
}
