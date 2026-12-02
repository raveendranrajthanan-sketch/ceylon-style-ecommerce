
import { useEffect } from "react";

import {Routes,Route,Navigate, useLocation} from "react-router";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import HomePage from "./pages/HomePage";
import ShopPage from "./pages/ShopPage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderHistoryPage from "./pages/OrderHistoryPage";
import AdminOrdersPage from "./pages/AdminOrdersPage";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLoginPage from "./pages/AdminLoginPage";
import AdminProductsPage from "./pages/AdminProductsPage";
import CategoriesPage from "./pages/CategoriesPage";
import ContactPage from "./pages/ContactPage";
import CustomerLoginPage from "./pages/CustomerLoginPage";
import CustomerSignupPage from "./pages/CustomerSignupPage";
import MyAccountPage from "./pages/MyAccountpage";

import useCart from "./hooks/useCart";

// =====================================
// SCROLL TO TOP ON PAGE CHANGE
// =====================================
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant"
    });
  }, [pathname]);

  return null;
}

// =====================================
// CUSTOMER AUTHENTICATION
// =====================================
const isCustomerLoggedIn = () => {
  try {
    const customer = JSON.parse(
      localStorage.getItem("customerLoggedIn")
    );

    return Boolean(customer?.email);
  } catch {
    return false;
  }
};

// =====================================
// CUSTOMER PROTECTED ROUTE
// =====================================
function CustomerRoute({ children }) {
  return isCustomerLoggedIn()
    ? children
    : <Navigate to="/login" replace />;
}

// =====================================
// ADMIN PROTECTED ROUTE
// =====================================
function AdminRoute({ children }) {
  return localStorage.getItem("adminLoggedIn") === "true"
    ? children
    : <Navigate to="/admin/login" replace />;
}

// =====================================
// MAIN APP
// =====================================
function App() {
  const {
    cartItems,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    cartCount,
  } = useCart();

  const customerLoggedIn = isCustomerLoggedIn();

  return (
    <>
      {/* SCROLL TO TOP */}
      <ScrollToTop />

      {/* TOP CONTACT INFORMATION BAR */}
      <div className="top-contact-bar">
        <div className="top-contact-container">

          {/* LEFT SIDE */}
          <div className="top-contact-group top-contact-left">

            <div className="top-contact-item">
              <span aria-hidden="true">☎</span>
              <a href="tel:0771234567">0771234567</a>
            </div>

            <div className="top-contact-item">
              <span aria-hidden="true">◷</span>
              <span>10+ Hours Daily</span>
            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="top-contact-group top-contact-right">

            <div className="top-contact-item">
              <span aria-hidden="true">✉</span>
              <a href="mailto:CeylonStyle@gmail.com">
                CeylonStyle@gmail.com
              </a>
            </div>

            <div className="top-contact-item">
              <span aria-hidden="true">◉</span>
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp: +94771234567
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* NAVBAR */}
      <Navbar cartCount={cartCount} />

      {/* MAIN CONTENT */}
      <main>
        <Routes>

          {/* DEFAULT PAGE */}
          <Route
            path="/"
            element={
              <Navigate
                to={customerLoggedIn ? "/home" : "/login"}
                replace
              />
            }
          />

          {/* CUSTOMER AUTHENTICATION */}
          <Route
            path="/login"
            element={<CustomerLoginPage />}
          />

          <Route
            path="/signup"
            element={<CustomerSignupPage />}
          />

          {/* CUSTOMER HOME */}
          <Route
            path="/home"
            element={
              <CustomerRoute>
                <HomePage onAdd={addToCart} />
              </CustomerRoute>
            }
          />

          {/* CUSTOMER CATEGORIES */}
          <Route
            path="/categories"
            element={
              <CustomerRoute>
                <CategoriesPage />
              </CustomerRoute>
            }
          />

          {/* CUSTOMER SHOP */}
          <Route
            path="/shop"
            element={
              <CustomerRoute>
                <ShopPage onAdd={addToCart} />
              </CustomerRoute>
            }
          />

          {/* CUSTOMER CART */}
          <Route
            path="/cart"
            element={
              <CustomerRoute>
                <CartPage
                  cartItems={cartItems}
                  updateQuantity={updateQuantity}
                  removeFromCart={removeFromCart}
                  onAdd={addToCart}
                />
              </CustomerRoute>
            }
          />

          {/* CUSTOMER CHECKOUT */}
          <Route
            path="/checkout"
            element={
              <CustomerRoute>
                <CheckoutPage
                  cartItems={cartItems}
                  clearCart={clearCart}
                />
              </CustomerRoute>
            }
          />

          {/* CUSTOMER ORDERS */}
          <Route
            path="/orders"
            element={
              <CustomerRoute>
                <OrderHistoryPage />
              </CustomerRoute>
            }
          />

          {/* CUSTOMER ACCOUNT */}
          <Route
            path="/account"
            element={
              <CustomerRoute>
                <MyAccountPage />
              </CustomerRoute>
            }
          />

          {/* CONTACT */}
          <Route
            path="/contact"
            element={
              <CustomerRoute>
                <ContactPage />
              </CustomerRoute>
            }
          />

          {/* ADMIN LOGIN */}
          <Route
            path="/admin/login"
            element={<AdminLoginPage />}
          />

          {/* ADMIN DASHBOARD */}
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />

          {/* ADMIN PRODUCTS */}
          <Route
            path="/admin/products"
            element={
              <AdminRoute>
                <AdminProductsPage />
              </AdminRoute>
            }
          />

          {/* ADMIN ORDERS */}
          <Route
            path="/admin/orders"
            element={
              <AdminRoute>
                <AdminOrdersPage />
              </AdminRoute>
            }
          />

          {/* FALLBACK */}
          <Route
            path="*"
            element={
              <Navigate
                to={customerLoggedIn ? "/home" : "/login"}
                replace
              />
            }
          />

        </Routes>
      </main>

      {/* FOOTER */}
      <Footer />

    </>
  );
}

export default App;
