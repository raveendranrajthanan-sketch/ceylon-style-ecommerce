
import { useState } from "react";
import { useNavigate } from "react-router";

function CustomerSignupPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const customers = JSON.parse(
      localStorage.getItem("ceylonCustomers") || "[]"
    );

    const existingCustomer = customers.find(
      (customer) =>
        customer.email.toLowerCase() === email.trim().toLowerCase()
    );

    if (existingCustomer) {
      setError("This email is already registered.");
      return;
    }

    const newCustomer = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      createdAt: new Date().toISOString(),
    };

    customers.push(newCustomer);

    localStorage.setItem(
      "ceylonCustomers",
      JSON.stringify(customers)
    );

    navigate("/login");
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
          <span>CREATE ACCOUNT</span>
          <span />
        </div>

        <div className="login-heading">
          <h2>Join Our Style</h2>
          <p>Create your account and discover premium fashion.</p>
        </div>

        <form onSubmit={handleSignup}>

          <div className="premium-login-field">
            <label htmlFor="customer-name">FULL NAME</label>
            <input
              id="customer-name"
              type="text"
              placeholder="Enter your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              required
            />
          </div>

          <div className="premium-login-field">
            <label htmlFor="signup-email">EMAIL ADDRESS</label>
            <input
              id="signup-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="premium-login-field">
            <label htmlFor="signup-password">PASSWORD</label>

            <div className="login-password-wrapper">
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                placeholder="Create a password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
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

          <div className="premium-login-field">
            <label htmlFor="confirm-password">CONFIRM PASSWORD</label>
            <input
              id="confirm-password"
              type="password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              required
            />
          </div>

          {error && (
            <div className="premium-login-error">
              {error}
            </div>
          )}

          <button type="submit" className="premium-login-button">
            SIGN UP <span>→</span>
          </button>

        </form>

        <div className="auth-switch-text">
          Already have an account?{" "}
          <button 
            type="button" 
            onClick={() => navigate("/login")} 
            className="auth-switch-link">
            Login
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

export default CustomerSignupPage;
