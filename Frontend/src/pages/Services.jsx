import { useNavigate } from "react-router-dom";
import {
  MdFlightTakeoff,
  MdHotel,
  MdTravelExplore,
  MdHealthAndSafety,
  MdLocalOffer,
  MdSupportAgent
} from "react-icons/md";

const Services = () => {
  const navigate = useNavigate();
  const handleStartBooking = () => {
    const token = localStorage.getItem("token");
    if (token) {
      // If already logged in, take user to the dashboard
      navigate("/admin");
    } else {
      // Otherwise prompt them to log in to book
      navigate("/login");
    }
  };

  const iconHoverEffect = (e, active) => {
    e.target.style.transform = active
      ? "translateY(-6px) rotate(15deg) scale(1.2)"
      : "translateY(0) rotate(0) scale(1)";
    e.target.style.transition = "transform 0.4s ease";
  };

  const toSlug = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const getServicePath = (title) => `/services/${toSlug(title)}`;

  // main services with unique animations
 const mainServices = [
  {
    icon: <MdFlightTakeoff size={44} color="#1d4ed8" />,
    title: "Flight Booking",
    description:
      "Find and book flights worldwide with competitive prices and flexible options.",
    features: [
      "Compare 500+ airlines",
      "Real-time pricing",
      "Flexible cancellation",
      "Price alerts"
    ],
    animation: "translateY(-6px)"
  },
  {
    icon: <MdHotel size={44} color="#1d4ed8" />,
    title: "Hotel Reservations",
    description:
      "Discover and reserve hotels from budget to luxury accommodations.",
    features: [
      "1M+ properties",
      "Best price guarantee",
      "Free cancellation",
      "Exclusive deals"
    ],
    animation: "translateY(-8px)"
  },
  {
    icon: <MdTravelExplore size={44} color="#1d4ed8" />,
    title: "Tour Packages",
    description:
      "Explore curated tour packages designed to showcase the best destinations.",
    features: [
      "Expert guides",
      "All-inclusive pricing",
      "Group discounts",
      "Flexible itineraries"
    ],
   animation: "translateX(10px)"
  },
  {
    icon: <MdHealthAndSafety size={44} color="#1d4ed8" />,
    title: "Travel Insurance",
    description:
      "Protect your trip with comprehensive travel insurance coverage.",
    features: [
      "Medical coverage",
      "Trip cancellation",
      "Baggage protection",
      "24/7 support"
    ],
    animation: "translateX(10px)"
  },
  {
    icon: <MdLocalOffer size={44} color="#1d4ed8" />,
    title: "Coupon Packages",
    description: "Exclusive discount coupons for travel services.",
    features: [
      "Flight discounts",
      "Hotel deals",
      "Tour savings",
      "Bundle offers"
    ],
    animation: "rotate(-5deg)"
  },
  {
    icon: <MdSupportAgent size={44} color="#1d4ed8" />,
    title: "Online Support",
    description: "24/7 online support for all your travel needs.",
    features: [
      "Live chat",
      "Email support",
      "Phone assistance",
      "Travel advice"
    ],
    animation: "translateY(8px)"
  }
];

  const additionalServices = [
    { icon: "🚗", title: "Car Rentals", description: "Reserve vehicles at competitive rates with flexible options.", animation: "translateX(10px)" },
    { icon: "🍽️", title: "Restaurant Reservations", description: "Book tables at top-rated restaurants with ease.", animation: "translateY(-8px)" },
    { icon: "🎫", title: "Activity Booking", description: "Access thousands of curated experiences and tours.", animation: "rotate(5deg)" },
    { icon: "📱", title: "Mobile App", description: "Manage your trip on-the-go with our travel companion app.", animation: "scale(1.05)" },
    { icon: "🌐", title: "Travel Blog", description: "Get inspiration and travel tips from experts.", animation: "translateY(10px)" },
    { icon: "💬", title: "24/7 Support", description: "Our multilingual support team is here for you anytime.", animation: "rotate(-5deg)" }
  ];

  const whyChooseUs = [
    { title: "Best Price Guarantee", description: "We guarantee the lowest prices or refund the difference.", animation: "scale(1.05)" },
    { title: "Trusted by Millions", description: "Over 10M+ customers worldwide trust us for travel.", animation: "translateY(-10px)" },
    { title: "Expert Support", description: "Our travel experts provide personalized 24/7 support.", animation: "rotate(4deg)" },
    { title: "Easy & Secure", description: "Simple booking process with secure payments.", animation: "translateX(8px)" },
    { title: "Mobile Friendly", description: "Book and manage your trips anytime, anywhere.", animation: "translateY(8px)" },
    { title: "Exclusive Deals", description: "Access offers not available anywhere else.", animation: "rotate(-5deg)" }
  ];

  const steps = [
    { icon: "🗺️", title: "Plan Your Trip", description: "Choose your destination and create your dream itinerary.", animation: "translateY(-8px)" },
    { icon: "🛫", title: "Book with Confidence", description: "Secure your booking with our trusted payment system.", animation: "scale(1.08)" },
    { icon: "📱", title: "Manage Your Trip", description: "Easily modify your bookings anytime.", animation: "rotate(4deg)" },
    { icon: "🏝️", title: "Enjoy Your Journey", description: "Relax and make unforgettable memories.", animation: "translateY(10px)" }
  ];

  return (
    <main style={{ fontFamily: "Poppins, sans-serif", backgroundColor: "#f7f8fa" }}>

      {/* Hero Section */}
      <section
        style={{
          padding: "100px 60px",
          textAlign: "center",
          color: "#ffffff",
          backgroundImage:
            "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('https://static.vecteezy.com/system/resources/previews/005/192/699/non_2x/travel-background-concept-planning-essential-vacation-trip-items-summer-travel-accessories-with-camera-sunglasses-compass-map-notebook-coffee-mug-and-plane-for-traveler-s-on-background-free-photo.JPG')",
          backgroundPosition: "center",
        }}
      >
        <h1 style={{ fontSize: "52px", fontWeight: "800", marginBottom: "20px" }}>
          Our Services
        </h1>
        <p style={{ fontSize: "20px", color: "#fcfcfc", maxWidth: "700px", margin: "0 auto", textAlign: "justify" }}>
          Everything you need for a smooth, stress-free travel experience — all in one place. Our travel planner platform helps users create personalized trip plans based on their interests, budget, and travel duration. It allows travelers to explore destinations, find suitable hotels,and manage travel schedules easily.
      </p>
      </section>

      {/* Main Services */}
      <section style={{ padding: "80px 60px", backgroundColor: "#eef2ff" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "700", color: "#1f1953", textAlign: "center", marginBottom: "60px" }}>
          Core Services
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "40px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}>
          {mainServices.map((s, i) => (
            <div key={i}
              style={{
                background: "linear-gradient(120deg, #9191bb, #0c143a)" ,
                padding: "40px 30px",
                borderRadius: "16px",
                transition: "transform 0.4s ease, box-shadow 0.4s ease",
                textAlign: "center",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = s.animation; e.currentTarget.style.boxShadow = "0 15px 25px rgba(30, 58, 138, 0.2)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}>
              <p style={{ fontSize: "50px", marginBottom: "15px", display: "inline-block" }}
                onMouseEnter={(e) => iconHoverEffect(e, true)}
                onMouseLeave={(e) => iconHoverEffect(e, false)}>
                {s.icon}
              </p>
              <h3 style={{ fontSize: "22px", fontWeight: "600", color: "#fafbfd" }}>{s.title}</h3>
              <p style={{ color: "#f6f5fa", fontSize: "15px", marginTop: "10px" }}>{s.description}</p>
              <ul style={{ listStyle: "none", padding: 0, marginTop: "15px", textAlign: "justify" }}>
                {s.features.map((f, j) => <li key={j} style={{ color: "#f3f6fa", marginBottom: "6px",content:"justify" }}>✅ {f}</li>)}
              </ul>
              <button
  className="cta-button"
  onClick={() => navigate(getServicePath(s.title))}
  style={{
    background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    color: "#252424",
    border: "none",
    padding: "14px 40px",
    borderRadius: "30px",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 8px 25px rgba(37,99,235,0.4)",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = "translateY(-4px)";
    e.target.style.boxShadow = "0 12px 30px rgba(59,130,246,0.6)";
   e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 8px 25px rgba(37,99,235,0.4)";
    e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #2563eb 100%)"; // original bg
  }}
>
 Learn More
</button>

            </div>
          ))}
        </div>
      </section>

      {/* Additional Services */}
      <section style={{ padding: "80px 60px", background: "linear-gradient(to right, #11073b, #281d55)" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "700", color: "#d9e3e9", textAlign: "center", marginBottom: "50px" }}>
          Additional Services
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}>
          {additionalServices.map((s, i) => (
            <div key={i}
              style={{
                backgroundColor: "#dedce9",
                padding: "30px",
                borderRadius: "12px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                borderLeft: "5px solid #0284c7",
                transition: "transform 0.4s ease",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = s.animation}
              onMouseLeave={(e) => e.currentTarget.style.transform = "none"}>
              <p style={{ fontSize: "40px" }}
                onMouseEnter={(e) => iconHoverEffect(e, true)}
                onMouseLeave={(e) => iconHoverEffect(e, false)}>
                {s.icon}
              </p>
              <h3 style={{ fontSize: "20px", fontWeight: "600", color: "#04053a" }}>{s.title}</h3>
              <p style={{ color: "#221c55" }}>{s.description}</p>
             <button
  className="cta-button"
  onClick={() => navigate(getServicePath(s.title))}
  style={{
    background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    color: "#1a1919",
    border: "none",
    padding: "14px 40px",
    borderRadius: "30px",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 8px 25px rgba(37,99,235,0.4)",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = "translateY(-4px)";
    e.target.style.boxShadow = "0 12px 30px rgba(59,130,246,0.6)";
    e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 8px 25px rgba(37,99,235,0.4)";
    e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #2563eb 100%)"; // original bg
  }}
>
  Learn More
</button>

            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section style={{ padding: "80px 60px", backgroundColor: "#f4f4f8" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "700", color: "#1e105c", textAlign: "center", marginBottom: "60px" }}>
          Why Choose TravelPlanner?
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          maxWidth: "1100px",
          margin: "0 auto"
        }}>
          {whyChooseUs.map((w, i) => (
            <div key={i}
              style={{
                background: "linear-gradient(145deg, #384361, #121253)",
                padding: "35px 25px",
                borderRadius: "16px",
                textAlign: "center",
                transition: "transform 0.4s ease",
                cursor: "pointer"
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = w.animation}
              onMouseLeave={(e) => e.currentTarget.style.transform = "none"}>
              <h3 style={{ color: "#f0ecf5", fontWeight: "700" }}>{w.title}</h3>
              <p style={{ color: "#cdcdda" }}>{w.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Service Process */}
      <section style={{ padding: "80px 60px", background: "linear-gradient(120deg, #9191bb, #0c143a)" }}>
        <h2 style={{ fontSize: "36px", fontWeight: "700", color: "#edeef7", textAlign: "center", marginBottom: "50px" }}>
          How Our Service Works
        </h2>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "40px",
          maxWidth: "1000px",
          margin: "0 auto"
        }}>
          {steps.map((s, i) => (
            <div key={i}
              style={{
                backgroundColor: "#d3d4da",
                padding: "35px 25px",
                borderRadius: "16px",
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                textAlign: "center",
                transition: "transform 0.4s ease",
              }}
              onMouseEnter={(e) => e.currentTarget.style.transform = s.animation}
              onMouseLeave={(e) => e.currentTarget.style.transform = "none"}>
              <div style={{
                width: "70px",
                height: "70px",
                background: "linear-gradient(135deg, #2e4180, #3051ac)",
                color: "#171718",
                borderRadius: "50%",
                fontSize: "32px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 15px"
              }}
                onMouseEnter={(e) => iconHoverEffect(e, true)}
                onMouseLeave={(e) => iconHoverEffect(e, false)}>
                {s.icon}
              </div>
              <h3 style={{ color: "#11174b", fontWeight: "700" }}>{s.title}</h3>
              <p style={{ color: "#0c1a38" }}>{s.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: "100px 60px", background: "linear-gradient(120deg, #dddfe9, #bbcce6)", textAlign: "center", color: "#418825" }}>
        <h2 style={{ fontSize: "42px", fontWeight: "800", marginBottom: "20px", color: "#1e293b" }}>
          Ready to Book Your Dream Trip?
        </h2>
        <p style={{ fontSize: "18px", maxWidth: "600px", margin: "0 auto 40px", color: "#1e293b" }}>
          Start exploring today and make memories that will last a lifetime.
        </p>
       <button
  className="cta-button"
  onClick={handleStartBooking}
  style={{
    background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    color: "#1f1e1e",
    border: "none",
    padding: "14px 40px",
    borderRadius: "30px",
    fontSize: "18px",
    fontWeight: "700",
    cursor: "pointer",
    boxShadow: "0 8px 25px rgba(37,99,235,0.4)",
    transition: "all 0.3s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.transform = "translateY(-4px)";
    e.target.style.boxShadow = "0 12px 30px rgba(59,130,246,0.6)";
     e.target.style.background="linear-gradient(135deg,#ffffff,#3b82f6)"; // hover bg
  }}
  onMouseLeave={(e) => {
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "0 8px 25px rgba(37,99,235,0.4)";
    e.target.style.background="linear-gradient(135deg,#3b82f6 0%, #2563eb 100%)"; // original bg
  }}
>
 Start Booking Now
</button>

      </section>
    </main>
  );
};

export default Services;
