
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

function MyAccountPage() {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState(null);

  useEffect(() => {
    try {
      const savedCustomer = JSON.parse(
        localStorage.getItem("customerLoggedIn")
      );

      if (!savedCustomer) {
        navigate("/login");
        return;
      }

      setCustomer(savedCustomer);
    } catch {
      navigate("/login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("customerLoggedIn");

    window.dispatchEvent(new Event("customerAuthChanged"));

    setCustomer(null);
    navigate("/login", { replace: true });
  };

  if (!customer) {
    return null;
  }

  return (
    <div className="my-account-page">
      <div className="container">

        <div className="account-heading">
          <span>CEYLON STYLE / MY ACCOUNT</span>
          <h1>My Account</h1>
          <p>Manage your profile and shopping activities.</p>
        </div>

        <div className="account-layout">

          <aside className="account-sidebar">

            <div className="account-profile-card">
              <div className="account-avatar">
                {customer.name?.charAt(0).toUpperCase()}
              </div>

              <h3>{customer.name}</h3>
              <p>{customer.email}</p>
              <span className="account-member-label">
                CUSTOMER MEMBER
              </span>
            </div>

            <nav className="account-navigation">
              <Link to="/account" className="active">
                <span>♙</span> My Profile
              </Link>

              <Link to="/orders">
                <span>▤</span> My Orders
              </Link>

              <button type="button" onClick={handleLogout}>
                <span>↪</span> Logout
              </button>
            </nav>

          </aside>

          <main className="account-main-content">

            <div className="account-welcome-card">
              <div>
                <span>WELCOME BACK</span>
                <h2>Hello, {customer.name}!</h2>
                <p>
                  Welcome to your personal Ceylon Style account.
                  Explore your orders and manage your profile.
                </p>
              </div>

              <div className="account-welcome-icon">
                ♛
              </div>
            </div>

            <div className="account-details-card">
              <div className="account-section-heading">
                <div>
                  <span>PERSONAL INFORMATION</span>
                  <h3>Account Details</h3>
                </div>
              </div>

              <div className="account-detail-grid">

                <div className="account-detail-item">
                  <label>FULL NAME</label>
                  <strong>{customer.name}</strong>
                </div>

                <div className="account-detail-item">
                  <label>EMAIL ADDRESS</label>
                  <strong>{customer.email}</strong>
                </div>

                <div className="account-detail-item">
                  <label>ACCOUNT STATUS</label>
                  <strong className="account-status">
                    Active
                  </strong>
                </div>

                <div className="account-detail-item">
                  <label>MEMBERSHIP</label>
                  <strong>Standard Member</strong>
                </div>

              </div>
            </div>

            <div className="account-orders-card">
              <div>
                <h3>My Orders</h3>
                <p>View and track your shopping orders.</p>
              </div>

              <Link to="/orders">
                VIEW ORDERS →
              </Link>
            </div>

          </main>
        </div>
      </div>
    </div>
  );
}

export default MyAccountPage;
