import { FaPlaneDeparture, FaGlobeAsia, FaTags, FaLock, FaHeadset, FaStar } from "react-icons/fa";
const Features = () => {
  const features = [
  {
    icon: <FaPlaneDeparture size={36} color="#2563eb" />,
    title: "Easy Booking",
    description:
      "Book flights, hotels, and tours in just a few clicks with our streamlined booking system.",
  },
  {
    icon: <FaGlobeAsia size={36} color="#2563eb" />,
    title: "Global Destinations",
    description:
      "Explore thousands of destinations across the globe and find your perfect travel spot.",
  },
  {
    icon: <FaTags size={36} color="#2563eb" />,
    title: "Best Prices",
    description:
      "Get the best deals and exclusive offers on all your travel bookings.",
  },
  {
    icon: <FaLock size={36} color="#2563eb" />,
    title: "Secure Payment",
    description:
      "Your payment information is safe and secure with our encrypted transactions.",
  },
  {
    icon: <FaHeadset size={36} color="#2563eb" />,
    title: "24/7 Support",
    description:
      "Our customer support team is available around the clock to assist you.",
  },
  {
    icon: <FaStar size={36} color="#2563eb" />,
    title: "Top Rated",
    description:
      "Trusted by millions of travelers worldwide with 4.8/5 star rating.",
  },
];

  return (
    <section
      style={{
        padding: "90px 60px",
        background:
          "linear-gradient(135deg, #e0f2fe 0%, #bfdbfe 50%, #93c5fd 100%)",
        fontFamily: "Poppins, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative floating gradient spots */}
      <div
        style={{
          position: "absolute",
          top: "15%",
          left: "5%",
          width: "150px",
          height: "150px",
          borderRadius: "50%",
          background: "rgba(37,99,235,0.15)",
          filter: "blur(70px)",
          animation: "float 6s ease-in-out infinite",
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "10%",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "rgba(29,78,216,0.15)",
          filter: "blur(70px)",
          animation: "floatReverse 8s ease-in-out infinite",
        }}
      ></div>

      {/* Section Title */}
      <h2
        style={{
          fontSize: "42px",
          fontWeight: "800",
          color: "#1e3a8a",
          textAlign: "center",
          marginBottom: "60px",
          letterSpacing: "1px",
        }}
      >
        Why Choose TravelPlanner? 
      </h2>

      {/* Features Grid */}
      <article
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "40px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {features.map((feature, index) => (
          <div
            key={index}
            style={{
              background: "rgba(255,255,255,0.9)",
              borderRadius: "16px",
              padding: "35px 25px",
              textAlign: "center",
              boxShadow: "0 8px 25px rgba(0,0,0,0.08)",
              transition: "transform 0.4s ease, box-shadow 0.4s ease",
              opacity: 0,
              animation: `fadeInUp 0.8s ease ${index * 0.15}s forwards`,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow =
                "0 15px 35px rgba(37,99,235,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 8px 25px rgba(0,0,0,0.08)";
            }}
          >
            <div
              style={{
                width: "72px",
                height: "72px",
                margin: "0 auto 20px",
                borderRadius: "18px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "rgba(37, 99, 235, 0.12)",
                boxShadow: "0 10px 22px rgba(37,99,235,0.18)",
              }}
              aria-label={feature.title}
            >
              {feature.icon}
            </div>
            <h3
              style={{
                fontSize: "20px",
                fontWeight: "700",
                color: "#1e3a8a",
                marginBottom: "10px",
              }}
            >
              {feature.title}
            </h3>
            <p
              style={{
                color: "#334155",
                lineHeight: "1.7",
                fontSize: "15px",
                maxWidth: "90%",
                margin: "0 auto",
              }}
            >
              {feature.description}
            </p>
          </div>
        ))}
      </article>

      <style>{`
        @keyframes fadeInUp {
          0% {
            transform: translateY(30px);
            opacity: 0;
          }
          100% {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes floatReverse {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(20px); }
        }
      `}</style>
    </section>
  );
};

export default Features;
