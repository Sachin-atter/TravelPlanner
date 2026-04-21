import { useNavigate } from "react-router-dom";

const Destinations = () => {
  const navigate = useNavigate();

  const toSlug = (text) =>
    text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

 const destinations = [
  {
    name: "Paris, France",
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80",
    description: "Experience the romance and beauty of the City of Light"
  },
  {
    name: "Tokyo, Japan",
    image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
    description: "Discover the perfect blend of tradition and modernity"
  },
  {
    name: "Bali, Indonesia",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80",
    description: "Relax on pristine beaches and explore tropical paradise"
  },
  {
    name: "New York, USA",
    image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80",
    description: "Experience the energy and excitement of the Big Apple"
  },
  {
    name: "Dubai, UAE",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80",
    description: "Indulge in luxury and modern architecture in the desert"
  },
  {
    name: "Barcelona, Spain",
    image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=800&q=80",
    description: "Explore vibrant culture, art, and Mediterranean beauty"
  }
];

  const iconHoverEffect = (e, active) => {
    e.target.style.transform = active
      ? "translateY(-6px) rotate(12deg) scale(1.2)"
      : "translateY(0) rotate(0) scale(1)";
    e.target.style.transition = "transform 0.4s ease";
  };

  return (
    <section
      style={{
        padding: "80px 60px",
        background: "linear-gradient(135deg, #091641, #10334b)",
        fontFamily: "Poppins, sans-serif"
      }}
    >
      <h2
        style={{
          fontSize: "42px",
          fontWeight: "800",
          color: "#ebeff8",
          textAlign: "center",
          marginBottom: "60px"
        }}
      >
        Popular Destinations
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "40px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        {destinations.map((dest, index) => (
          <div
            key={index}
            style={{
              background: "linear-gradient(145deg, #ffffff, #e7ecf1)",
              borderRadius: "16px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              overflow: "hidden",
              transition: "transform 0.4s ease, box-shadow 0.4s ease",
              cursor: "pointer",
              textAlign: "center"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 12px 25px rgba(201, 210, 231, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            <header
              style={{
                position: "relative",
                height: "220px",
                overflow: "hidden",
                borderBottom: "2px solid rgba(255,255,255,0.35)",
                transition: "transform 0.4s ease"
              }}
            >
              <img
                src={dest.image}
                alt={dest.name}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                  transition: "transform 0.4s ease",
                }}
                onError={(e) => {
                  if (e.target) {
                    e.target.src = "https://picsum.photos/800/450?random=12";
                  }
                }}
              />
            </header>

            <div style={{ padding: "30px" }}>
              <h3
                style={{
                  fontSize: "20px",
                  fontWeight: "700",
                  color: "#141469",
                  marginBottom: "10px"
                }}
              >
                {dest.name}
              </h3>
              <p
                style={{
                  color: "#0c2442",
                  lineHeight: "1.6",
                  marginBottom: "20px"
                }}
              >
                {dest.description}
              </p>
             {/* ✅ Clickable Button */}
<button
  className="cta-button"
  onClick={() => navigate(`/destinations/${toSlug(dest.name)}`)}
  style={{
    background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
    color: "#1a1818",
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
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Destinations;
