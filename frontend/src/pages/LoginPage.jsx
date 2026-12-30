import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { loginApi } from "../api/authApi";
import AuthShell from "../components/auth/AuthShell.jsx";
import AuthField from "../components/auth/AuthField.jsx";
import SubmitButton from "../components/auth/SubmitButton.jsx";

const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const data = await loginApi(form);
      localStorage.setItem("token", data.token);
      toast.success("Login successful");
      navigate("/");
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to continue shopping"
      footer={
        <>
          Don’t have an account?{" "}
          <Link to="/signup" className="font-medium text-black underline">Sign up</Link>
        </>
      }
    >
      <form onSubmit={handleLogin} className="space-y-5">
        <AuthField label="Email" type="email" name="email" autoComplete="email"
          placeholder="you@example.com" value={form.email} onChange={handleChange} />
        <AuthField label="Password" type="password" name="password" autoComplete="current-password"
          placeholder="Enter your password" value={form.password} onChange={handleChange} />
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
        <SubmitButton loading={loading} loadingText="Signing in...">Sign in</SubmitButton>
      </form>
    </AuthShell>
  );
};

export default LoginPage;
