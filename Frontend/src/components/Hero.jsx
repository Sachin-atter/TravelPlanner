import "./Hero.css";
import Destinations from "../components/Destinations";
import bg from "../assets/bg.svg";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleExploreClick = () => {
    // Navigate to an existing route so the button works
    navigate("/services");
  };

  return (
    <section
      className="hero"
      style={{
        backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        color: "#f8fafc",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      {/* Floating Gradient Orbs */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "10%",
          width: "200px",
          height: "200px",
          background: "rgba(59,130,246,0.3)",
          borderRadius: "50%",
          filter: "blur(80px)",
          animation: "float 6s ease-in-out infinite",
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "10%",
          width: "180px",
          height: "180px",
          background: "rgba(96,165,250,0.3)",
          borderRadius: "50%",
          filter: "blur(70px)",
          animation: "floatReverse 7s ease-in-out infinite",
        }}
      ></div>

      {/* Content */}
      <header
        className="hero-content"
        style={{
          maxWidth: "800px",
          zIndex: 2,
          animation: "fadeIn 2s ease-out forwards",
        }}
      >
        <h1
          style={{
            fontSize: "clamp(36px, 6vw, 60px)",
            fontWeight: "800",
            lineHeight: "1.2",
            marginBottom: "20px",
            color: "#ffffff",
          }}
        >
          Let’s Plan Your{" "}
          <span
            className="highlight"
            style={{
              background: "linear-gradient(90deg, #60a5fa, #3b82f6, #2563eb)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Perfect Journey
          </span>
        </h1>
        <p
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            marginBottom: "35px",
            color: "#e2e8f0",
            lineHeight: "1.7",
            animation: "fadeInUp 2s ease-out 0.5s forwards",
          }}
        >
          Discover breathtaking destinations, plan stress-free, and make memories
          that last forever.
        </p>

        {/* ✅ Clickable Button */}
<button
  className="cta-button"
  onClick={handleExploreClick}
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
  Explore Now
</button>
      </header>
    </section>
  );
};

export default Hero;