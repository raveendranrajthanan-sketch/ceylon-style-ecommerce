
import { useState } from "react";
import { Link, useNavigate } from "react-router";

function CustomerLoginPage() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const loginValue = identifier.trim();

    // ADMIN LOGIN
    if (loginValue.toLowerCase() === "admin") {
      if (password === "12345") {
        localStorage.setItem("adminLoggedIn", "true");
        navigate("/admin");
      } else {
        setError("Invalid admin username or password.");
      }

      return;
    }

    // CUSTOMER LOGIN
    try {
      const customers = JSON.parse(
        localStorage.getItem("ceylonCustomers") || "[]"
      );

      const customer = customers.find(
        (item) =>
          item.email?.toLowerCase() === loginValue.toLowerCase() &&
          item.password === password
      );

      if (!customer) {
        setError("Invalid email or password. Please try again.");
        return;
      }

      localStorage.setItem(
        "customerLoggedIn",
        JSON.stringify({
          name: customer.name,
          email: customer.email,
        })
      );

      window.dispatchEvent(new Event("customerAuthChanged"));
      navigate("/home");

    } catch {
      setError("Unable to login. Please try again.");
    }
  };

  return (
    <div className="premium-login-page">
      <div className="login-decoration login-decoration-one" />
      <div className="login-decoration login-decoration-two" />

      <div className="premium-login-card">

        {/* BRAND */}
        <div className="login-brand">
          <span className="login-crown">♛</span>
          <h1>CEYLON STYLE</h1>
          <span className="login-brand-tagline">
            PREMIUM FASHION
          </span>
        </div>

        <div className="login-divider">
          <span />
          <span>ACCOUNT ACCESS</span>
          <span />
        </div>

        <div className="login-heading">
          <h2>Welcome Back</h2>
          <p>
            Sign in to continue your fashion journey.
          </p>
        </div>

        {/* SINGLE LOGIN FORM */}
        <form onSubmit={handleLogin}>

          <div className="premium-login-field">
            <label htmlFor="login-identifier">
              EMAIL ADDRESS / ADMIN USERNAME
            </label>

            <input
              id="login-identifier"
              type="text"
              placeholder="Enter your email or username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              autoComplete="username"
              required
            />
          </div>

          <div className="premium-login-field">
            <label htmlFor="login-password">
              PASSWORD
            </label>

            <div className="login-password-wrapper">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
                required
              />

              <button
                type="button"
                className="login-show-password"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          {error && (
            <div className="premium-login-error" role="alert">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="premium-login-button"
          >
             LOGIN <span>→</span>
          </button>

        </form>

        <div className="auth-switch-text">
          Don't have an account?{" "}
          <button
            type="button"
            onClick={() => navigate("/signup")}
            className="auth-switch-link"
          >
            Sign Up
          </button>
        </div>

        <div className="login-security-note">
          <span>♢</span>
          Welcome to Ceylon Style
        </div>

      </div>
    </div>
  );
}

export default CustomerLoginPage;
