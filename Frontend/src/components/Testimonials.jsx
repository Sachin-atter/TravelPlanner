const Testimonials = () => {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Travel Enthusiast",
      image: "https://i.pravatar.cc/140?img=47",
      text: "TravelPlanner made planning my Europe trip so easy! The booking process was seamless and I saved a lot of money with their deals.",
    },
    {
      name: "Michael Chen",
      role: "Business Traveler",
      image: "https://i.pravatar.cc/140?img=65",
      text: "As someone who travels frequently, TravelPlanner has become my go-to platform. Excellent customer service and competitive pricing!",
    },
    {
      name: "Emma Wilson",
      role: "Adventure Seeker",
      image: "https://i.pravatar.cc/140?img=12",
      text: "I booked my dream vacation to Bali through TravelPlanner. Everything was perfect from start to finish. Highly recommended!",
    },
  ];

  return (
    <section
      style={{
        padding: "90px 60px",
        background:
          "linear-gradient(135deg, #e0f2fe 0%, #bfdbfe 50%, #93c5fd 100%)",
        fontFamily: "Poppins, sans-serif",
      }}
    >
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
        What Our Travelers Say 
      </h2>

      <article
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "30px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {testimonials.map((testimonial, index) => (
          <article
            key={index}
            style={{
              background: "rgba(255, 255, 255, 0.9)",
              borderRadius: "16px",
              padding: "35px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
              textAlign: "center",
              borderTop: "4px solid #2563eb",
              transition: "transform 0.4s ease, box-shadow 0.4s ease",
              animation: `fadeInUp 0.8s ease ${index * 0.2}s forwards`,
              opacity: 0,
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-10px)";
              e.currentTarget.style.boxShadow =
                "0 18px 40px rgba(37,99,235,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 12px 30px rgba(0,0,0,0.08)";
            }}
          >
            <div
              style={{
                width: "112px",
                height: "112px",
                margin: "0 auto 18px",
                borderRadius: "50%",
                overflow: "hidden",
                boxShadow: "0 12px 25px rgba(0,0,0,0.18)",
                animation: "floatIcon 3s ease-in-out infinite",
              }}
              aria-label={testimonial.name}
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
                onError={(e) => {
                  if (e.target) {
                    e.target.src = "https://picsum.photos/140/140?random=1";
                  }
                }}
              />
            </div>
            <p
              style={{
                fontSize: "18px",
                fontWeight: "700",
                color: "#1e3a8a",
                marginBottom: "4px",
              }}
            >
              {testimonial.name}
            </p>
            <p
              style={{
                fontSize: "14px",
                color: "#475569",
                marginBottom: "18px",
                fontWeight: "500",
              }}
            >
              {testimonial.role}
            </p>
            <blockquote
              style={{
                color: "#334155",
                lineHeight: "1.7",
                fontStyle: "normal",
                fontSize: "15px",
              }}
            >
              “{testimonial.text}”
            </blockquote>
          </article>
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
        @keyframes floatIcon {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
