
import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useNavigate } from "react-router";

function Navbar({ cartCount = 0 }) {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const profileRef = useRef(null);

  const [customer, setCustomer] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("customerLoggedIn")) || null;
    } catch {
      return null;
    }
  });

  // CUSTOMER AUTHENTICATION SYNC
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
    window.addEventListener("storage", updateCustomer);

    return () => {
      window.removeEventListener("customerAuthChanged", updateCustomer);
      window.removeEventListener("storage", updateCustomer);
    };
  }, []);

  // CLOSE PROFILE WHEN CLICKING OUTSIDE
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // CLOSE ALL MENUS
  const closeMenus = () => {
    setIsOpen(false);
    setProfileOpen(false);
  };

  // CUSTOMER LOGOUT
  const handleCustomerLogout = () => {
    localStorage.removeItem("customerLoggedIn");

    setCustomer(null);
    closeMenus();

    window.dispatchEvent(new Event("customerAuthChanged"));

    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark premium-navbar sticky-top">
      <div className="container-fluid navbar-full-width">

        {/* BRAND LOGO */}
        <Link
          className="navbar-brand premium-brand"
          to="/home"
          onClick={closeMenus}
          aria-label="Ceylon Style Home"
        >
          <span className="brand-crown">♛</span>
          <span className="brand-name">CEYLON STYLE</span>
          <span className="brand-tagline">PREMIUM FASHION</span>
        </Link>

        {/* MOBILE MENU BUTTON */}
        <button
          className={`navbar-toggler ${isOpen ? "active" : ""}`}
          type="button"
          onClick={() => {
            setIsOpen((prev) => !prev);
            setProfileOpen(false);
          }}
          aria-controls="mainNavbar"
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAVIGATION CONTENT */}
        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="mainNavbar"
        >

          {/* NAVIGATION LINKS */}
          <ul className="navbar-nav mx-auto premium-nav-links">

            <li className="nav-item">
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={closeMenus}
              >
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={closeMenus}
              >
                Categories
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/shop"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={closeMenus}
              >
                Shop
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
                onClick={closeMenus}
              >
                Contact
              </NavLink>
            </li>

          </ul>

          {/* RIGHT SIDE ACTIONS */}
          <div className="premium-nav-actions">

            {/* SHOPPING BAG */}
            <div className="luxury-cart-btn">

              <Link
                to="/cart"
                className="luxury-cart-icon"
                aria-label={`Shopping bag, ${cartCount} items`}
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
                  aria-hidden="true"
                >
                  <path d="M5 8h14l-1 13H6L5 8Z" />
                  <path d="M9 8V6a3 3 0 0 1 6 0v2" />
                </svg>

                <span className="luxury-cart-count">
                  {cartCount}
                </span>
              </Link>
            </div>

            
{/* CUSTOMER PROFILE */}
<div
  className="premium-profile-wrapper"
  ref={profileRef}
>
  <button
    type="button"
    className="premium-profile-link"
    onClick={() => {
      if (!customer) {
        closeMenus();
        navigate("/login");
      } else {
        setProfileOpen((prev) => !prev);
      }
    }}
    aria-label={customer ? "Open my account menu" : "Customer login"}
    aria-expanded={customer ? profileOpen : undefined}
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
      aria-hidden="true"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
    </svg>
  </button>

  {/* LOGGED-IN CUSTOMER MENU */}
  {customer && profileOpen && (
    <div className="premium-profile-dropdown">

      <div className="profile-dropdown-header">
        <div className="profile-avatar">
          <svg
            viewBox="0 0 24 24"
            width="23"
            height="23"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <circle cx="12" cy="8" r="4" />
            <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
          </svg>
        </div>

        <div className="profile-user-info">
          <strong>{customer.name || "My Account"}</strong>
          <small>{customer.email || ""}</small>
        </div>
      </div>

      <div className="profile-dropdown-links">

        <Link to="/account" onClick={closeMenus}>
          <span>♙</span>
          My Account
        </Link>

        <Link to="/orders" onClick={closeMenus}>
          <span>▤</span>
          My Orders
        </Link>

        <button
          type="button"
          className="profile-logout-btn"
          onClick={handleCustomerLogout}
        >
          <span>↪</span>
          Logout
        </button>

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
