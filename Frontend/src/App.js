import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import ServiceDetail from "./pages/ServiceDetail";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DestinationDetail from "./pages/DestinationDetail";
import Footer from "./components/Footer";
import AdminDashboard from "./pages/AdminDashboard";
import PrivateRoute from "./PrivateRoute";
import Blog from "./pages/Blog";
import Guides from "./pages/Guides";
import FAQ from "./pages/FAQ";
import Privacy from "./pages/Privacy";
import { useEffect, useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();

  //  Check login status
  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  //  Logout handler
  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <div className="App">
      {/*  NAVBAR */}
      <nav
        className="navbar navbar-expand-lg"
        style={{
          background:
            "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #3b82f6 100%)",
          backdropFilter: "blur(10px)",
          padding: "12px 20px",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          boxShadow: "0 2px 20px rgba(0,0,0,0.1)",
        }}
      >
        <div className="container-fluid">
          {/* Brand Logo */}
          <Link
            className="navbar-brand"
            to="/"
            style={{
              color: "#ffffff",
              fontWeight: "800",
              fontSize: "22px",
              letterSpacing: "1px",
              textShadow: "0 0 8px rgba(13, 39, 82, 0.4)",
            }}
          >
             TravelPlanner
          </Link>

          {/* Toggler for Mobile */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
            style={{ border: "none" }}
          >
            <span
              className="navbar-toggler-icon"
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='%23ffffff' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255,255,255,0.8)' stroke-width='2' stroke-linecap='round' stroke-miterlimit='10' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e\")",
              }}
            ></span>
          </button>

          {/* Navbar Links */}
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              {[
                { name: "Home", path: "/" },
                { name: "About", path: "/about" },
                { name: "Contact", path: "/contact" },
              ].map((link, index) => (
                <li className="nav-item" key={index}>
                  <Link
                    className="nav-link"
                    to={link.path}
                    style={{
                      color: "#fff",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                      borderBottom: "2px solid transparent",
                      paddingBottom: "6px",
                      marginRight: "10px",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = "#3b82f6";
                      e.target.style.borderBottom = "2px solid #3b82f6";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = "#fff";
                      e.target.style.borderBottom = "2px solid transparent";
                    }}
                  >
                    {link.name}
                  </Link>
                </li>
              ))}

              {/* Services dropdown */}
              <li className="nav-item dropdown">
                <span
                  className="nav-link dropdown-toggle"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  style={{
                    color: "#fff",
                    fontWeight: "600",
                    cursor: "pointer",
                    borderBottom: "2px solid transparent",
                    paddingBottom: "6px",
                    marginRight: "10px",
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.color = "#3b82f6";
                    e.target.style.borderBottom = "2px solid #3b82f6";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.color = "#fff";
                    e.target.style.borderBottom = "2px solid transparent";
                  }}
                >
                  Services
                </span>
                <ul className="dropdown-menu" style={{ background: "rgba(15,23,42,0.95)" }}>
                  <li>
                    <Link className="dropdown-item" to="/services" style={{ color: "#fff" }}>
                      All Services
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/flight-booking" style={{ color: "#fff" }}>
                      Flight Booking
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/hotel-reservations" style={{ color: "#fff" }}>
                      Hotel Reservations
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/tour-packages" style={{ color: "#fff" }}>
                      Tour Packages
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/travel-insurance" style={{ color: "#fff" }}>
                      Travel Insurance
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/coupon-packages" style={{ color: "#fff" }}>
                      Coupon Packages
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/online-support" style={{ color: "#fff" }}>
                      Online Support
                    </Link>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/car-rentals" style={{ color: "#fff" }}>
                      Car Rentals
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/restaurant-reservations" style={{ color: "#fff" }}>
                      Restaurant Reservations
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/activity-booking" style={{ color: "#fff" }}>
                      Activity Booking
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/mobile-app" style={{ color: "#fff" }}>
                      Mobile App
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/travel-blog" style={{ color: "#fff" }}>
                      Travel Blog
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" to="/services/24-7-support" style={{ color: "#fff" }}>
                      24/7 Support
                    </Link>
                  </li>
                </ul>
              </li>
            </ul>

            {/* Right Buttons */}
            <div style={{ display: "flex", gap: "10px", marginLeft: "auto" }}>
              {isLoggedIn ? (
                <>
                  <Link
                    to="/admin"
                    style={{
                      color: "#fff",
                      textDecoration: "none",
                      padding: "10px 20px",
                      background: "rgba(55,65,81,0.6)",
                      borderRadius: "8px",
                      fontSize: "15px",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "rgba(55,65,81,1)";
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 6px 20px rgba(59,130,246,0.3)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "rgba(55,65,81,0.6)";
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    Dashboard
                  </Link>

                  <button
                    onClick={handleLogout}
                    style={{
                      color: "#fff",
                      textDecoration: "none",
                      padding: "10px 20px",
                      background: "linear-gradient(135deg, #ef4444, #dc2626)",
                      borderRadius: "8px",
                      border: "none",
                      fontSize: "15px",
                      fontWeight: "700",
                      cursor: "pointer",
                      transition: "all 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 8px 25px rgba(239,68,68,0.4)";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "none";
                    }}
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    style={{
                      color: "#110441",
                      textDecoration: "none",
                      padding: "10px 20px",
                      background: "rgba(55,65,81,0.6)",
                      borderRadius: "8px",
                      fontSize: "15px",
                      fontWeight: "600",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = "rgba(55,65,81,1)";
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 6px 20px rgba(59,130,246,0.3)";
                       e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = "rgba(55,65,81,0.6)";
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "none";
                     e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #c8d0e0)"; // original bg
                    }}
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    style={{
                      color: "#110441",
                      textDecoration: "none",
                      padding: "10px 20px",
                      background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                      borderRadius: "8px",
                      fontSize: "15px",
                      fontWeight: "700",
                      transition: "all 0.3s ease",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.transform = "translateY(-2px)";
                      e.target.style.boxShadow = "0 8px 25px rgba(59,130,246,0.4)";
                       e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = "translateY(0)";
                      e.target.style.boxShadow = "none";
                       e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #c8d0e0 100%)"; // original bg
                    }}
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/*  ROUTES */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/about"
          element={
            <>
              <About />
              <Footer />
            </>
          }
        />
        <Route
          path="/services"
          element={
            <>
              <Services />
              <Footer />
            </>
          }
        />
        <Route
          path="/services/:serviceId"
          element={
            <>
              <ServiceDetail />
              <Footer />
            </>
          }
        />
        <Route
          path="/destinations/:destinationId"
          element={
            <>
              <DestinationDetail />
              <Footer />
            </>
          }
        />
        <Route
          path="/contact"
          element={
            <>
              <Contact />
              <Footer />
            </>
          }
        />
        <Route path="/blog" element={<Blog />} />
<Route path="/guides" element={<Guides />} />
<Route path="/faq" element={<FAQ />} />
<Route path="/privacy" element={<Privacy />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/*  Protected Admin Route */}
        <Route
          path="/admin"
          element={
            <PrivateRoute>
              <AdminDashboard />
            </PrivateRoute>
          }
        />
      </Routes>

      <style>{`
        @keyframes glow {
          0% { box-shadow: 0 0 5px rgba(59,130,246,0.5); }
          50% { box-shadow: 0 0 15px rgba(59,130,246,0.8); }
          100% { box-shadow: 0 0 5px rgba(59,130,246,0.5); }
        }

        /* Fix dropdown hover contrast (Bootstrap white hover background) */
        .dropdown-menu .dropdown-item {
          color: #fff;
        }
        .dropdown-menu .dropdown-item:hover,
        .dropdown-menu .dropdown-item:focus {
          background-color: rgba(59, 130, 246, 0.35);
          color: #fff;
        }

        /* Keep dropdown items readable on keyboard navigation */
        .dropdown-menu .dropdown-item:active {
          background-color: rgba(59, 130, 246, 0.45);
          color: #fff;
        }
      `}</style>
    </div>
  );
}

export default function WrappedApp() {
  // Wrap App inside Router (so useNavigate works)
  return (
    <Router>
      <App />
    </Router>
  );
}
