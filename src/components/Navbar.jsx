
import { useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router";

function Navbar({ cartCount = 0 }) {
const navigate = useNavigate();
const [isOpen, setIsOpen] = useState(false);
const [profileOpen, setProfileOpen] = useState(false);
const [customer, setCustomer] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("customerLoggedIn")) || null;
  } catch {
    return null;
  }
});

useEffect(() => {
  const updateCustomer = () => {
    try {
      const loggedCustomer = JSON.parse(
        localStorage.getItem("customerLoggedIn")
      );

      setCustomer(loggedCustomer);
    } catch {
      setCustomer(null);
    }
  };

  window.addEventListener("customerAuthChanged", updateCustomer);

  return () => {
    window.removeEventListener("customerAuthChanged", updateCustomer);
  };
}, []);
 
  useState(() => {
  try {
    return JSON.parse(localStorage.getItem("customerLoggedIn")) || null;
  } catch {
    return null;
  }
});
  const closeMenus = () => {
    setIsOpen(false);
    setProfileOpen(false);
  };
  const handleCustomerLogout = () => {
  localStorage.removeItem("customerLoggedIn");

  setCustomer(null);
  closeMenus();

  navigate("/login");
};
  return (
    <nav className="navbar navbar-expand-lg navbar-dark premium-navbar sticky-top">
      <div className="container">

        {/* BRAND LOGO */}
        <Link
          className="navbar-brand premium-brand"
          to="/"
          onClick={closeMenus}
        >
          <span className="brand-crown">♛</span>
          <span className="brand-name">CEYLON STYLE</span>
          <span className="brand-tagline">PREMIUM FASHION</span>
        </Link>

        {/* MOBILE TOGGLE */}
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-controls="mainNavbar"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAVIGATION */}
        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="mainNavbar"
        >
          <ul className="navbar-nav mx-auto premium-nav-links">

            <li className="nav-item">
              <NavLink to="/" end className="nav-link" onClick={closeMenus}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/categories" className="nav-link" onClick={closeMenus}>
                Categories
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/shop" className="nav-link" onClick={closeMenus}>
                Shop
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink to="/contact" className="nav-link" onClick={closeMenus}>
                Contact
              </NavLink>
            </li>

          </ul>

          
              {/* NAVIGATION ACTIONS */}
              <div className="premium-nav-actions">

                {/* SHOPPING CART */}
                <div className="luxury-cart-btn">
                  <Link
                    to="/cart"
                    className="luxury-cart-icon"
                    aria-label={`Open shopping cart, ${cartCount} items`}
                    onClick={closeMenus}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="25"
                      height="25"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 8h14l-1 13H6L5 8Z" />
                      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                    </svg>

                    <span className="luxury-cart-count">{cartCount}</span>
                  </Link>

                  <span className="luxury-cart-text">
                    <strong>SHOPPING BAG</strong>
                    <small>View your cart</small>
                  </span>
                </div>

                {/* PROFILE - RIGHT EDGE */}
                <div className="premium-profile-wrapper">
                  <button
                    type="button"
                    className={`premium-profile-link ${profileOpen ? "active" : ""}`}
                    onClick={() => setProfileOpen((prev) => !prev)}
                    aria-label="Open profile menu"
                    aria-expanded={profileOpen}
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width="23"
                      height="23"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                    </svg>
                  </button>

                  {profileOpen && (
                    <div className="premium-profile-dropdown">
                      <div className="profile-dropdown-header">
                        <div className="profile-avatar">
                          <svg viewBox="0 0 24 24" width="23" height="23"
                            fill="none" stroke="currentColor" strokeWidth="1.8">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                          </svg>
                        </div>

                        <div>
                          <strong>{customer ? customer.name : "My Account"}</strong>
                          <small>
                            {customer ? customer.email : "Welcome to Ceylon Style"}
                          </small>
                        </div>
                      </div>

                      <div className="profile-dropdown-links">
                        {customer ? (
                          <>
                            <Link to="/orders" onClick={closeMenus}>
                              <span>♙</span> My Orders
                            </Link>

                            <button
                              type="button"
                              className="profile-logout-btn"
                              onClick={handleCustomerLogout}
                            >
                              <span>↪</span> Logout
                            </button>
                          </>
                        ) : (
                          <>
                            <Link to="/login" onClick={closeMenus}>
                              <span>♙</span> Customer Login
                            </Link>

                            <Link to="/signup" onClick={closeMenus}>
                              <span>✦</span> Create Account
                            </Link>
                          </>
                        )}

                        <Link to="/admin/login" onClick={closeMenus}>
                          <span>♛</span> Admin Login
                        </Link>
                      </div>
                    </div>
                  )}
                </div>

              </div>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
