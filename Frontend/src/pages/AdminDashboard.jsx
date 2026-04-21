// AdminDashboard.jsx
import React, { useState, useEffect } from "react";

import {
  FaHome,
  FaGlobe,
  FaUsers,
  FaClipboardList,
  FaStar,
  FaTags,
  FaLifeRing,
  FaMoon,
  FaSun,
  FaSignOutAlt,
  FaBars,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import API from "../api";

/**
 * Single-file Admin Dashboard (frontend-only)
 * - Single-page (useState) navigation for all sections:
 *   dashboard, destinations, users, bookings, reviews, offers, support
 * - Dropdown filters above Destinations and Bookings (2 each)
 * - All buttons/cards clickable and change active page
 * - CSS animations for dropdowns and cards (no external libs)
 * - All sample destinations/locations included
 */

const AdminDashboard = () => {
  // --- UI state
  const [activePage, setActivePage] = useState("dashboard"); // dashboard | destinations | users | bookings | reviews | offers | support
  const [darkMode, setDarkMode] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();

  // filters (destinations + bookings)
  const [destFilterLocation, setDestFilterLocation] = useState("All");
  const [destFilterTracking, setDestFilterTracking] = useState("All");
  const [bookingFilterStatus, setBookingFilterStatus] = useState("All");
  const [bookingFilterPayment, setBookingFilterPayment] = useState("All");
  const [bookingFilterCategory, setBookingFilterCategory] = useState("All");

  // real data state (initialize with empty arrays; fallback data applied later if needed)
  const [users, setUsers] = useState([]);
  const [destinations, setDestinations] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [coupons, setCoupons] = useState([]);
  const [support, setSupport] = useState({ chatMessages: [], supportTickets: [] });

  // --- Admin user
  const user = { name: "Sachin Thakur", email: "admin@travelplanner.com" };

  // --- Sample Data (full, frontend-only)
  // Destinations (includes location field, arrival/leaving/tracking/boarding/dropping)
  const dummyDestinations = [
  {
    id: "D001",
    name: "Paris, France",
    location: "Europe",
    image: "🗼",
    description: "Experience the romance and beauty of the City of Light.",
    price: "₹85,000",
    arrivalTime: "09:00 AM",
    leavingTime: "07:00 PM",
    tracking: "Enabled",
    boardingPoints: ["Charles de Gaulle Airport"],
    droppingPoints: ["Eiffel Tower", "Louvre Museum"],
  },
  {
    id: "D002",
    name: "Tokyo, Japan",
    location: "Asia",
    image: "🗾",
    description: "Discover the perfect blend of tradition and modernity.",
    price: "₹1,20,000",
    arrivalTime: "10:00 AM",
    leavingTime: "09:00 PM",
    tracking: "Live Link",
    boardingPoints: ["Narita Airport", "Shibuya Station"],
    droppingPoints: ["Tokyo Tower", "Akihabara"],
  },
  {
    id: "D003",
    name: "Bali, Indonesia",
    location: "Asia",
    image: "🏝️",
    description: "Relax on pristine beaches and explore tropical paradise.",
    price: "₹70,000",
    arrivalTime: "08:00 AM",
    leavingTime: "06:00 PM",
    tracking: "Enabled",
    boardingPoints: ["Ngurah Rai Airport"],
    droppingPoints: ["Kuta Beach", "Ubud Palace"],
  },
  {
    id: "D004",
    name: "New York, USA",
    location: "North America",
    image: "🗽",
    description: "Experience the energy and excitement of the Big Apple.",
    price: "₹1,50,000",
    arrivalTime: "09:30 AM",
    leavingTime: "08:30 PM",
    tracking: "Enabled",
    boardingPoints: ["JFK Airport", "Times Square"],
    droppingPoints: ["Statue of Liberty", "Central Park"],
  },
  {
    id: "D005",
    name: "Dubai, UAE",
    location: "Middle East",
    image: "🏙️",
    description: "Indulge in luxury and modern architecture in the desert.",
    price: "₹90,000",
    arrivalTime: "07:30 AM",
    leavingTime: "09:00 PM",
    tracking: "Live Link",
    boardingPoints: ["Dubai International Airport"],
    droppingPoints: ["Burj Khalifa", "Palm Jumeirah"],
  },
  {
    id: "D006",
    name: "Barcelona, Spain",
    location: "Europe",
    image: "🎨",
    description: "Explore vibrant culture, art, and Mediterranean beauty.",
    price: "₹95,000",
    arrivalTime: "08:00 AM",
    leavingTime: "07:00 PM",
    tracking: "Enabled",
    boardingPoints: ["Barcelona Airport"],
    droppingPoints: ["Sagrada Família", "La Rambla"],
  },
];

  // Users
  const dummyUsers = [
    { userID: "Amit@124", name: "Amit Sharma", email: "amit@example.com", passengers: 2, age: 29 },
    { userID: "Priya@123", name: "Priya Verma", email: "priya@example.com", passengers: 1, age: 24 },
    { userID: "Rohan@365", name: "Rohan Singh", email: "rohan@example.com", passengers: 3, age: 32 },
    { userID: "Sneha@324", name: "Sneha Patel", email: "sneha@example.com", passengers: 4, age: 27 },
    { userID: "Karan@999", name: "Karan Mehra", email: "karan@example.com", passengers: 1, age: 26 },
  ];

  // Bookings
  const dummyBookings = [
    {
      bookingId: "BK1001",
      username: "Amit@124",
      userId: { name: "Amit Sharma" },
      destinationId: { name: "Goa" },
      status: "Confirmed",
      payment: "Paid (UPI)",
      contactDetails: "9998887770 / amit@example.com",
      bookingDate: new Date("2026-02-10"),
      bookingType: "Round-trip",
      category: "Flight",
    },
    {
      bookingId: "BK1002",
      username: "Priya@123",
      userId: { name: "Priya Verma" },
      destinationId: { name: "Shimla" },
      status: "Pending",
      payment: "Pending",
      contactDetails: "8887776665 / priya@example.com",
      bookingDate: new Date ("2026-02-22"),
      bookingType: "One-way",
      category: "Hotel",
    },
    {
      bookingId: "BK1003",
      username: "Rohan@365",
      userId: { name: "Rohan Singh" },
      destinationId: { name: "Manali" },
      status: "Cancelled",
      payment: "Refunded",
      contactDetails: "7776665554 / rohan@example.com",
      bookingDate: new Date("2026-01-05"),
      bookingType: "One-way",
      category: "Transfer",
    },
    {
      bookingId: "BK1004",
      username: "Sneha@324",
      userId: { name: "Sneha Patel" },
      destinationId: { name: "Jaipur" },
      status: "Confirmed",
      payment: "Paid (Card)",
      contactDetails: "6665554443 / sneha@example.com",
      bookingDate: new Date("2026-03-01"),
      bookingType: "Round-trip",
      category: "Flight",
    },
  ];

  // Reviews
  const dummyReviews = [
    {
      id: "R001",
      userId: { name: "Amit Sharma" },
      destinationId: { name: "Goa" },
      reviewTitle: "Amazing beaches!",
      reviewDescription: "Loved the stay and the service. Highly recommended.",
      overallRating: 4,
      reviewDate: new Date("2026-02-12"),
    },
    {
      id: "R002",
      userId: { name: "Sneha Patel" },
      destinationId: { name: "Manali" },
      reviewTitle: "Cozy trip",
      reviewDescription: "Weather was chilly but beautiful.",
      overallRating: 3,
      reviewDate: new Date("2026-01-20"),
    },
    {
      id: "R003",
      userId: { name: "Priya Verma" },
      destinationId: { name: "Shimla" },
      reviewTitle: "Fantastic experience",
      reviewDescription: "Great hotels and food, will visit again.",
      overallRating: 5,
      reviewDate: new Date("2026-02-25"),
    },
  ];

  // Offers & Coupons
  const dummyCoupons = [
    { code: "WELCOME10", active: true, discountPercent: 10, usageCount: 120, expiry: new Date("2026-12-31") },
    { code: "WINTER20", active: false, discountPercent: 20, usageCount: 45, expiry: new Date("2025-12-01") },
    { code: "SPRING15", active: true, discountPercent: 15, usageCount: 30, expiry: new Date("2026-04-30") },
  ];

  // Support queries
  const dummySupport = {
    chatMessages: [
      { from: "user", message: "I need help with my booking BK1002", time: new Date("2026-02-23T10:12:00") },
      { from: "agent", message: "Sure — can you share your email?", time: new Date("2026-02-23T10:14:00") },
      { from: "user", message: "What's the boarding point for Manali?", time: new Date("2026-02-25T09:01:00") },
    ],
    supportTickets: [
      { ticketId: "TICK1001", subject: "Refund for cancelled trip", status: "Open", createdAt: new Date("2026-01-10") },
      { ticketId: "TICK1002", subject: "Change boarding point", status: "Resolved", createdAt: new Date("2026-02-05") },
    ],
  };

  // fetch real data and fallback to dummy values as needed
  useEffect(() => {
    async function loadData() {
      try {
        const [uRes, dRes, bRes, rRes] = await Promise.all([
          API.get("/users/all"),
          API.get("/destinations/all"),
          API.get("/bookings/all"),
          API.get("/reviews/all"),
        ]);

        setUsers((uRes.data && uRes.data.length) ? uRes.data : dummyUsers);
        setDestinations((dRes.data && dRes.data.length) ? dRes.data : dummyDestinations);
        setBookings((bRes.data && bRes.data.length) ? bRes.data : dummyBookings);
        setReviews((rRes.data && rRes.data.length) ? rRes.data : dummyReviews);
      } catch (err) {
        console.error("Dashboard fetch failed", err);
        // fall back to dummy data in case of error
        setUsers(dummyUsers);
        setDestinations(dummyDestinations);
        setBookings(dummyBookings);
        setReviews(dummyReviews);
      }
      // always load static items
      setCoupons(dummyCoupons);
      setSupport(dummySupport);
    }
    loadData();
  }, []);

  // --- Derived filtered lists (based on dropdowns)
  const dataDestinations = destinations.length ? destinations : dummyDestinations;
  const filteredDestinations = dataDestinations.filter((d) => {
    const locOk = destFilterLocation === "All" || d.location === destFilterLocation;
    const trackOk = destFilterTracking === "All" || d.tracking === destFilterTracking;
    return locOk && trackOk;
  });

  const dataBookings = bookings.length ? bookings : dummyBookings;
  const filteredBookings = dataBookings.filter((b) => {
    const statusOk = bookingFilterStatus === "All" || b.status === bookingFilterStatus;
    const payOk = bookingFilterPayment === "All" || b.payment === bookingFilterPayment;
    const categoryOk = bookingFilterCategory === "All" || (b.category || "").toString() === bookingFilterCategory;
    return statusOk && payOk && categoryOk;
  });

  const displayUsers = users.length ? users : dummyUsers;
  const displayReviews = reviews.length ? reviews : dummyReviews;
  const displaySupport = (support.chatMessages.length || support.supportTickets.length) ? support : dummySupport;

  // Dashboard stats count
  const pagesCount = 7; // dashboard, destinations, users, bookings, reviews, offers, support

  // initials for avatar
  const initials = user.name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

  // Sidebar menu items (include offers & support)
  const menuItems = [
    { key: "dashboard", icon: <FaHome />, label: "Dashboard" },
    { key: "destinations", icon: <FaGlobe />, label: "Destinations" },
    { key: "users", icon: <FaUsers />, label: "Users" },
    { key: "bookings", icon: <FaClipboardList />, label: "Bookings" },
    { key: "reviews", icon: <FaStar />, label: "Reviews" },
    { key: "offers", icon: <FaTags />, label: "Offers & Coupons" },
    { key: "support", icon: <FaLifeRing />, label: "Support Queries" },
  ];

  // handle logout (frontend-only; navigate to /login if present)
  const handleLogout = () => {
    // front-end only: if you have a login route, uncomment navigate
    try {
      navigate("/login");
    } catch (e) {
      console.log("Logout clicked - navigate not available in this environment.");
    }
  };

  // helper: format date dd-mm-yyyy
  function formatDate(d) {
    if (!d) return "N/A";
    const dd = d.getDate().toString().padStart(2, "0");
    const mm = (d.getMonth() + 1).toString().padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  }

  // helper: nested getValue and array/date handling
  function getValue(obj, path) {
    if (!obj) return "N/A";
    const val = path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
    if (val === undefined || val === null) return "N/A";
    if (val instanceof Date) return formatDate(val);
    if (Array.isArray(val)) return val.join(", ");
    if (typeof val === "boolean") return val ? "Yes" : "No";
    return String(val);
  }

  const handleAddBooking = () => {
    const username = window.prompt("Enter username (e.g. Amit@124):");
    if (!username) return;

    const destination = window.prompt("Enter destination name (e.g. Goa):");
    if (!destination) return;

    const category = window.prompt("Booking category (Flight / Hotel / Transfer):", "Flight") || "Flight";
    const bookingType = window.prompt("Booking type (Round-trip / One-way):", "Round-trip") || "Round-trip";
    const payment = window.prompt("Payment status (Paid (UPI) / Paid (Card) / Pending / Refunded):", "Paid (UPI)") || "Paid (UPI)";
    const status = window.prompt("Booking status (Confirmed / Pending / Cancelled):", "Confirmed") || "Confirmed";
    const contact = window.prompt("Contact (phone / email):");

    const newBooking = {
      bookingId: `BK${Math.floor(1000 + Math.random() * 9000)}`,
      username,
      userId: { name: username.split("@")[0] || username },
      destinationId: { name: destination },
      status,
      payment,
      contactDetails: contact || "",
      bookingDate: new Date(),
      bookingType,
      category,
    };

    setBookings((prev) => [newBooking, ...prev]);
    alert("New booking added (frontend-only).");
  };

  // small UI helpers for active styles
  const primaryText = darkMode ? "#f8fafc" : "#0b3a7a";
  const sidebarBg = darkMode ? "#0f172a" : "#0f172a"; // keep same tonal
  const sidebarColor = "#fff";

  return (
    <>
      <style>
        {`
        /* Animations */
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes dropdownFade {
          0% { opacity: 0; transform: translateY(-8px); }
          100% { opacity: 1; transform: translateY(0); }
        }

        /* dropdown animate helper */
        .dropdown-animate { animation: dropdownFade 0.38s ease; }

        /* basic resets for table */
        .table-compact th, .table-compact td { padding: 10px 12px; border-bottom: 1px solid rgba(0,0,0,0.06); text-align: left; }

        /* clickable hover */
        .clickable:hover { transform: translateY(-4px); box-shadow: 0 8px 30px rgba(0,0,0,0.12); transition: all 0.18s ease; }

        /* subtle focus */
        select:focus { outline: none; box-shadow: 0 6px 18px rgba(59,130,246,0.12); border-color: rgba(59,130,246,0.6); }
        button:focus { outline: none; box-shadow: 0 6px 18px rgba(99,102,241,0.12); }

        /* responsive tweaks */
        @media (max-width: 880px) {
          .top-row { flex-direction: column; gap: 14px; }
          aside { position: relative; height: auto; }
        }
        `}
      </style>

      <main
        style={{
          display: "flex",
          minHeight: "100vh",
          background: darkMode ? "linear-gradient(135deg,#071025,#0b172a)" : "linear-gradient(135deg,#f8fbff,#eef7ff)",
          color: primaryText,
          fontFamily: "Poppins, sans-serif",
          transition: "all 0.25s ease",
        }}
      >
        {/* Sidebar */}
        <aside
          style={{
            width: collapsed ? "76px" : "240px",
            background: sidebarBg,
            color: sidebarColor,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "18px 12px",
            transition: "width 0.25s ease",
            boxShadow: "4px 0 18px rgba(2,6,23,0.12)",
            position: "sticky",
            top: 0,
            height: "100vh",
          }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: collapsed ? "center" : "space-between", marginBottom: 18 }}>
              {!collapsed && <h2 style={{ fontSize: 18, fontWeight: 800 }}>🧭 Admin Panel</h2>}
              <button
                onClick={() => setCollapsed(!collapsed)}
                style={{ background: "transparent", border: "none", color: sidebarColor, cursor: "pointer", fontSize: 18 }}
                title="Toggle sidebar"
              >
                <FaBars />
              </button>
            </div>

            {menuItems.map((m) => (
              <div
                key={m.key}
                onClick={() => setActivePage(m.key)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: collapsed ? 0 : 12,
                  padding: "10px 12px",
                  margin: "8px 0",
                  cursor: "pointer",
                  borderRadius: 8,
                  background: activePage === m.key ? "rgba(255,255,255,0.06)" : "transparent",
                  fontWeight: 600,
                }}
                title={m.label}
              >
                <span style={{ fontSize: 16 }}>{m.icon}</span>
                {!collapsed && <span style={{ color: sidebarColor }}>{m.label}</span>}
              </div>
            ))}
          </div>

          <div style={{ textAlign: "center" }}>
            <button
              onClick={() => setDarkMode(!darkMode)}
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.06)",
                border: "none",
                color: sidebarColor,
                padding: "10px",
                borderRadius: 8,
                cursor: "pointer",
                marginBottom: 10,
                fontWeight: 700,
              }}
              title="Toggle dark mode"
            >
              {darkMode ? <FaSun /> : <FaMoon />} {!collapsed && "Mode"}
            </button>

            <button
              onClick={handleLogout}
              style={{
                width: "100%",
                background: "linear-gradient(90deg,#ef4444,#f97316)",
                border: "none",
                color: "#fff",
                padding: "10px",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: 700,
              }}
              title="Logout"
            >
              <FaSignOutAlt /> {!collapsed && "Logout"}
            </button>
          </div>
        </aside>

        {/* Main area */}
        <section style={{ flex: 1, padding: "28px 40px" }}>
          {/* Header */}
          <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 22 }}>
            <h1 style={{ fontSize: 28, fontWeight: 800 }}>{capitalize(activePage)}</h1>
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: "50%",
                  background: "#93c5fd",
                  color: "#042b4a",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                }}
                title={user.name}
              >
                {initials}
              </div>
              <div style={{ fontWeight: 700 }}>{user.name}</div>
            </div>
          </header>

          {/* Content area - single-page switching */}
          {activePage === "dashboard" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18, marginBottom: 22 }}>
              {/* Stats Cards */}
              <StatCard label="👥 Users" value={users.length} onClick={() => setActivePage("users")} color="#3b82f6"  />
              <StatCard label="🌍 Destinations" value={destinations.length} onClick={() => setActivePage("destinations")} color="#10b981" />
              <StatCard label="🧾 Bookings" value={bookings.length} onClick={() => setActivePage("bookings")} color="#f59e0b" />
              <StatCard label="⭐ Reviews" value={reviews.length} onClick={() => setActivePage("reviews")} color="#ef4444" />
              <StatCard label="📄 Pages" value={pagesCount} onClick={() => {}} color="#8b5cf6" />
              <StatCard label="🎟️ Offers" value={coupons.length} onClick={() => setActivePage("offers")} color="#06b6d4" />
              <StatCard label="💬 Support" value={support.supportTickets.length + support.chatMessages.length} onClick={() => setActivePage("support")} color="#20db2f" />
            </div>
          )}

          {/* DESTINATIONS */}
          {activePage === "destinations" && (
            <>
              <div className="dropdown-animate top-row" style={{ display: "flex", gap: 16, marginBottom: 18 }}>
                <FilterDropdown
                  label="Location"
                  options={["All", ...Array.from(new Set(dataDestinations.map((d) => d.location)))]}
                  value={destFilterLocation}
                  onChange={setDestFilterLocation}
                  darkMode={darkMode}
                />
                <FilterDropdown
                  label="Tracking"
                  options={["All", ...Array.from(new Set(dataDestinations.map((d) => d.tracking)))]}
                  value={destFilterTracking}
                  onChange={setDestFilterTracking}
                  darkMode={darkMode}
                />
                <div style={{ flex: 1 }} />
                <button
                  onClick={() => {
                    // quick action: highlight all tracking-enabled
                    setDestFilterTracking("Enabled");
                    setDestFilterLocation("All");
                  }}
                  style={{
                    padding: "8px 12px",
                    borderRadius: 8,
                    border: "none",
                    cursor: "pointer",
                    background: "linear-gradient(90deg,#3b82f6,#06b6d4)",
                    color: "#fff",
                    fontWeight: 700,
                  }}
                >
                  Show Tracking Enabled
                </button>
              </div>

              <DataTable
                title={`Destinations (${filteredDestinations.length})`}
                columns={["ID", "Name", "Location", "Price", "Arrival", "Leaving", "Tracking", "Boarding Points", "Dropping Points"]}
                data={filteredDestinations}
                keys={["id", "name", "location", "price", "arrivalTime", "leavingTime", "tracking", "boardingPoints", "droppingPoints"]}
                darkMode={darkMode}
              />
            </>
          )}

          {/* USERS */}
          {activePage === "users" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ fontWeight: 700 }}>Registered users ({displayUsers.length})</div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button
                    onClick={() => alert("Export CSV (frontend-only)")}
                    style={smallBtnStyle()}
                  >
                    Export CSV
                  </button>
                  <button
                    onClick={() => alert("Add user modal (not implemented)") }
                    style={smallBtnStyle(true)}
                  >
                    + Add User
                  </button>
                </div>
              </div>

              <DataTable
                title=""
                columns={["UserID", "Name", "Email", "Passengers", "Age"]}
                data={displayUsers}
                keys={["userID", "name", "email", "passengers", "age"]}
                darkMode={darkMode}
              />
            </>
          )}

          {/* BOOKINGS */}
          {activePage === "bookings" && (
            <>
              <div className="dropdown-animate top-row" style={{ display: "flex", gap: 16, marginBottom: 18 }}>
                <FilterDropdown
                  label="Status"
                  options={["All", ...Array.from(new Set(dataBookings.map((b) => b.status)))]}
                  value={bookingFilterStatus}
                  onChange={setBookingFilterStatus}
                  darkMode={darkMode}
                />
                <FilterDropdown
                  label="Payment"
                  options={["All", ...Array.from(new Set(dataBookings.map((b) => b.payment)))]}
                  value={bookingFilterPayment}
                  onChange={setBookingFilterPayment}
                  darkMode={darkMode}
                />
                <FilterDropdown
                  label="Category"
                  options={["All", ...Array.from(new Set(dataBookings.map((b) => b.category || "")))]}
                  value={bookingFilterCategory}
                  onChange={setBookingFilterCategory}
                  darkMode={darkMode}
                />
                <div style={{ flex: 1 }} />
                <button
                  onClick={() => {
                    setBookingFilterStatus("All");
                    setBookingFilterPayment("All");
                    setBookingFilterCategory("All");
                  }}
                  style={smallBtnStyle()}
                >
                  Reset Filters
                </button>
                <button
                  onClick={handleAddBooking}
                  style={smallBtnStyle(true)}
                >
                  + New Booking
                </button>
              </div>

              <DataTable
                title={`Bookings (${filteredBookings.length})`}
                columns={["Booking ID", "Username", "User", "Destination", "Category", "Payment", "Contact", "Date", "Type", "Status"]}
                data={filteredBookings}
                keys={["bookingId", "username", "userId.name", "destinationId.name", "category", "payment", "contactDetails", "bookingDate", "bookingType", "status"]}
                darkMode={darkMode}
              />
            </>
          )}

          {/* REVIEWS */}
          {activePage === "reviews" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ fontWeight: 700 }}>User Reviews ({displayReviews.length})</div>
                <div />
              </div>

              <DataTable
                title=""
                columns={["User", "Destination", "Title", "Description", "Rating", "Date"]}
                data={displayReviews}
                keys={["userId.name", "destinationId.name", "reviewTitle", "reviewDescription", "overallRating", "reviewDate"]}
                darkMode={darkMode}
              />
            </>
          )}

          {/* OFFERS & COUPONS */}
          {activePage === "offers" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <div style={{ fontWeight: 700 }}>Offers & Coupons ({coupons.length})</div>
                <div style={{ display: "flex", gap: 10 }}>
                  <button onClick={() => alert("Create coupon (frontend-only)") } style={smallBtnStyle(true)}>+ New Coupon</button>
                </div>
              </div>

              <DataTable
                title=""
                columns={["Code", "Active", "Discount %", "Usage Count", "Expiry"]}
                data={dummyCoupons}
                keys={["code", "active", "discountPercent", "usageCount", "expiry"]}
                darkMode={darkMode}
              />
            </>
          )}

          {/* SUPPORT QUERIES */}
          {activePage === "support" && (
            <>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                <div style={{ fontWeight: 700 }}>Support & Chat</div>
                <div />
              </div>

              <div style={{ marginBottom: 18 }}>
                <h3 style={{ marginBottom: 8 }}>💬 Chat Messages</h3>
                <div style={{ background: darkMode ? "#071022" : "#fff", borderRadius: 8, padding: 12, boxShadow: "0 6px 20px rgba(2,6,23,0.04)" }}>
                  {displaySupport.chatMessages.map((c, idx) => (
                    <div key={idx} style={{ marginBottom: 12, textAlign: c.from === "agent" ? "right" : "left" }}>
                      <small style={{ opacity: 0.7 }}>{c.from.toUpperCase()} • {formatDate(c.time)}</small>
                      <div style={{
                        display: "inline-block",
                        marginTop: 6,
                        padding: "10px 12px",
                        borderRadius: 10,
                        background: c.from === "agent" ? "#d1fae5" : (darkMode ? "#07111a" : "#f1f5f9"),
                        color: "#042b4a",
                        maxWidth: "85%",
                        textAlign: "left"
                      }}>
                        {c.message}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <DataTable
                title="Support Tickets"
                columns={["Ticket ID", "Subject", "Status", "Created At"]}
                data={displaySupport.supportTickets}
                keys={["ticketId", "subject", "status", "createdAt"]}
                darkMode={darkMode}
              />
            </>
          )}
        </section>
      </main>
    </>
  );
};

/* -------------------------
   Reusable UI components
   ------------------------- */

/* Small styled button helper */
function smallBtnStyle(primary = false) {
  return {
    padding: "8px 12px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    background: primary ? "linear-gradient(90deg,#6366f1,#06b6d4)" : "rgba(15,23,42,0.06)",
    color: primary ? "#fff" : "#042b4a",
    fontWeight: 700,
  };
}

/* Stat card used on Dashboard */
const StatCard = ({ label, value, onClick, color = "#3b82f6" }) => (
  <div
    onClick={onClick}
    className="clickable"
    style={{
      background: color,
      color: "#0d0344",
      borderRadius: 12,
      padding: 18,
      textAlign: "center",
      fontWeight: 800,
      cursor: typeof onClick === "function" ? "pointer" : "default",
      minHeight: 96,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    }}
    title={label}
  >
    <div style={{ fontSize: 18 }}>{label}</div>
    <div style={{ fontSize: 32, marginTop: 8 }}>{value}</div>
  </div>
);

/* FilterDropdown component (label + select) */
const FilterDropdown = ({ label, options, value, onChange, darkMode }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <label style={{ fontWeight: 700 }}>{label}:</label>
    <select
      className="dropdown-animate"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "8px 12px",
        borderRadius: 8,
        border: darkMode ? "1px solid #334155" : "1px solid #cbd5e1",
        background: darkMode ? "#071026" : "#fff",
        color: darkMode ? "#e6eef7" : "#042b4a",
        cursor: "pointer",
        minWidth: 160,
      }}
    >
      {options.map((opt) => (
        <option key={opt} value={opt}>
          {opt}
        </option>
      ))}
    </select>
  </div>
);

/* DataTable - generic table renderer */
const DataTable = ({ title, columns, data, keys, darkMode }) => (
  <div style={{ background: darkMode ? "#071022" : "#fff", borderRadius: 10, padding: 14, boxShadow: "0 10px 30px rgba(2,6,23,0.04)" }}>
    {title && <h3 style={{ marginBottom: 10 }}>{title}</h3>}
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }} className="table-compact">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} style={{ textAlign: "left", padding: "10px 12px", borderBottom: "1px solid rgba(2,6,23,0.06)", fontWeight: 700 }}>
                {c}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {data && data.length > 0 ? (
            data.map((row, i) => (
              <tr key={i} style={{ background: i % 2 === 0 ? (darkMode ? "#061323" : "#fff") : (darkMode ? "#05101b" : "#fbfdff") }}>
                {keys.map((k) => (
                  <td key={k} style={{ padding: "10px 12px", verticalAlign: "top" }}>
                    {renderCellValue(row, k)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} style={{ padding: 20, textAlign: "center" }}>
                No records found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  </div>
);

/* renderCellValue: supports nested keys, arrays, dates, booleans */
function renderCellValue(row, keyPath) {
  const val = keyPath.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), row);
  if (val === undefined || val === null) return "N/A";
  if (val instanceof Date) return formatDateUI(val);
  if (Array.isArray(val)) return val.length ? val.join(", ") : "—";
  if (typeof val === "boolean") return val ? "Yes" : "No";
  // numbers and strings
  return String(val);
}

function formatDateUI(d) {
  try {
    const dd = d.getDate().toString().padStart(2, "0");
    const mm = (d.getMonth() + 1).toString().padStart(2, "0");
    const yyyy = d.getFullYear();
    return `${dd}-${mm}-${yyyy}`;
  } catch (e) {
    return String(d);
  }
}

/* small util */
function capitalize(s) {
  if (!s) return "";
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export default AdminDashboard;