import loginBG from "../assets/login.png";
import axios from "../utils/axios.js";
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthProvider.jsx";
import { getErrorMessage } from "../utils/errorMessage.js";
import { FcGoogle } from "react-icons/fc";
import { notifyError, notifySuccess } from "../utils/notifications.js";
import AuthAppearanceControl from "./components/AuthAppearanceControl.jsx";
import PasswordField from "./components/PasswordField.jsx";

function Login() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [opacity, setOpacity] = useState(50);

  useEffect(() => {
    if (user) {
      if (user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/u", { replace: true });
      }
    }
  }, [user, navigate]);

  const submitHandle = async (e) => {
    e.preventDefault();
    setPasswordError("");
    try {
      const res = await axios.post("/api/user/login", {
        email,
        password,
      });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      notifySuccess("Login successful.");

      if (setUser) setUser(res.data.user);

      if (res.data.user.role === "admin") {
        navigate("/admin", { replace: true });
      } else {
        navigate("/u", { replace: true });
      }
    } catch (error) {
      if (error.response?.data?.field === "password") {
        setPasswordError(error.response.data.msg || "Wrong password. Please try again.");
        return;
      }

      if (error.response?.status === 404) {
        notifyError(error.response?.data?.msg || "No account exists with this email address.");
        return;
      }

      notifyError(getErrorMessage(error, "Login failed. Please try again."));
    }
  };

  return (
    <>
      <div
        className="min-h-screen flex items-center justify-center bg-cover bg-center relative px-4"
        style={{
          backgroundImage: `url(${loginBG})`,
        }}
      >
        <div className="relative w-full sm:w-150">
        <div style={{ opacity: opacity / 100 }} className="flex min-h-100 w-full flex-col items-center justify-center rounded-2xl border border-white/70 bg-white/95 p-6 text-center shadow-2xl shadow-slate-950/20 backdrop-blur-sm sm:p-8">
          <h1 className="font-bold text-4xl mb-6 text-gray-900">Login</h1>
          <form
            onSubmit={submitHandle}
            className="flex w-full flex-col items-center justify-center space-y-4"
          >
            <input
              type="email"
              placeholder="Email"
              value={email}
              className="border w-90 max-w-full border-gray-700 text-gray-900 rounded py-2 px-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onChange={(e) => setEmail(e.target.value)}
            />
            <div className="w-90 max-w-full">
              <PasswordField
                autoComplete="current-password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setPasswordError("");
                }}
                className={`border w-full text-gray-900 rounded py-2 px-4 focus:outline-none focus:ring-2 ${
                  passwordError
                    ? "border-red-600 focus:ring-red-500"
                    : "border-gray-700 focus:ring-blue-500"
                }`}
              />
              {passwordError && (
                <p className="text-left text-red-700 text-sm font-semibold mt-1">
                  {passwordError}
                </p>
              )}
            </div>

            {/* Forgot Password Link */}
            <div className="w-90 max-w-full text-right -mt-2">
              <Link
                to="/forgot-password"
                className="text-sm text-blue-600 font-semibold hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            <button
              type="submit"
              className="rounded-xl bg-green-600 px-9 py-3.5 text-base font-bold text-white shadow-md transition hover:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 cursor-pointer"
            >
              Login
            </button>
            <button
              type="button"
              disabled
              title="Google sign-in will be available after OAuth is configured"
              className="flex w-72 max-w-full items-center justify-center gap-3 rounded-xl border border-gray-300 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 shadow-sm cursor-not-allowed"
            >
              <FcGoogle aria-hidden="true" className="text-xl" />
              Continue with Google
            </button>
          </form>
          <p className="mt-4 text-sm text-gray-900 sm:text-base">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-semibold">
              Sign up
            </Link>
          </p>
        </div>
        <AuthAppearanceControl opacity={opacity} onChange={setOpacity} />
        </div>
      </div>
    </>
  );
}

export default Login;
