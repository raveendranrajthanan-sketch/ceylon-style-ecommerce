
import { useState } from "react";
import { Link, useNavigate } from "react-router";

function CustomerLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const customers = JSON.parse(
      localStorage.getItem("ceylonCustomers") || "[]"
    );

    const customer = customers.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!customer) {
      setError("Invalid email or password.");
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
  };

  return (
    <div className="premium-login-page">
      <div className="login-decoration login-decoration-one" />
      <div className="login-decoration login-decoration-two" />

      <div className="premium-login-card">

        <div className="login-brand">
          <span className="login-crown">♛</span>
          <h1>CEYLON STYLE</h1>
          <span className="login-brand-tagline">
            PREMIUM FASHION
          </span>
        </div>

        <div className="login-divider">
          <span />
          <span>CUSTOMER ACCESS</span>
          <span />
        </div>

        <div className="login-heading">
          <h2>Welcome Back</h2>
          <p>Sign in to continue your fashion journey.</p>
        </div>

        <form onSubmit={handleLogin}>

          <div className="premium-login-field">
            <label htmlFor="customer-email">EMAIL ADDRESS</label>
            <input
              id="customer-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="premium-login-field">
            <label htmlFor="customer-password">PASSWORD</label>

            <div className="login-password-wrapper">
              <input
                id="customer-password"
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
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          {error && (
            <div className="premium-login-error">
              {error}
            </div>
          )}

          <button type="submit" className="premium-login-button">
            SIGN IN <span>→</span>
          </button>

        </form>

        <div className="auth-switch-text">
          Don't have an account?{" "}
          <Link to="/signup">Create Account</Link>
        </div>

        <div className="login-back-link">
          <Link to="/">← Back to Website</Link>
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
