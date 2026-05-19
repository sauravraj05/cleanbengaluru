import { UserPlus } from "lucide-react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getApiError } from "../services/api";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    adminCode: ""
  });

  const handleChange = (event) => {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password
      };

      if (form.adminCode) payload.adminCode = form.adminCode;

      const session = await register(payload);
      toast.success(`Account created for ${session.user.name}`);
      navigate("/dashboard");
    } catch (error) {
      toast.error(getApiError(error));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl place-items-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="soft-card w-full max-w-lg p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-slate-950 dark:text-white">
            Create your civic account
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Citizens can report issues immediately after registration.
          </p>
        </div>

        <form className="grid gap-4" onSubmit={handleSubmit}>
          <div>
            <label className="label" htmlFor="name">
              Full name
            </label>
            <input
              className="field mt-1"
              id="name"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="email">
              Email
            </label>
            <input
              className="field mt-1"
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="password">
              Password
            </label>
            <input
              className="field mt-1"
              id="password"
              name="password"
              type="password"
              minLength="6"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="label" htmlFor="adminCode">
              Admin invite code
            </label>
            <input
              className="field mt-1"
              id="adminCode"
              name="adminCode"
              value={form.adminCode}
              onChange={handleChange}
              placeholder="Optional"
            />
          </div>
          <button className="primary-button w-full" type="submit" disabled={loading}>
            <UserPlus size={18} />
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>

        <p className="mt-5 text-center text-sm text-slate-600 dark:text-slate-300">
          Already registered?{" "}
          <Link className="font-bold text-civic-green" to="/login">
            Login
          </Link>
        </p>
      </div>
    </section>
  );
}
