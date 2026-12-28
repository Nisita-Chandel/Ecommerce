import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { signupApi } from "../api/authApi";
import AuthShell from "../components/auth/AuthShell.jsx";
import AuthField from "../components/auth/AuthField.jsx";
import SubmitButton from "../components/auth/SubmitButton.jsx";

const SignupPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await signupApi({ name: form.name, email: form.email, password: form.password });
      // register API does not return a token, so send the user to login
      toast.success("Account created. Please sign in.");
      navigate("/login");
    } catch (err) {
      setError(err.message || "Signup failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create account"
      subtitle="Join us to start shopping"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-black underline">Login</Link>
        </>
      }
    >
      <form onSubmit={handleSignup} className="space-y-4">
        <AuthField label="Full name" name="name" autoComplete="name"
          placeholder="Your name" value={form.name} onChange={handleChange} />
        <AuthField label="Email" type="email" name="email" autoComplete="email"
          placeholder="you@example.com" value={form.email} onChange={handleChange} />
        <AuthField label="Password" type="password" name="password" autoComplete="new-password"
          minLength={8} hint="At least 8 characters" value={form.password} onChange={handleChange} />
        <AuthField label="Confirm password" type="password" name="confirmPassword" autoComplete="new-password"
          value={form.confirmPassword} onChange={handleChange} />
        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
        )}
        <SubmitButton loading={loading} loadingText="Creating account...">Create account</SubmitButton>
      </form>
    </AuthShell>
  );
};

export default SignupPage;
