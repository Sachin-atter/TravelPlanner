const Newsletter = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const email = e.target.elements[0]?.value?.trim();
    if (email) {
      alert(`Thanks for subscribing with ${email}!`);
      e.target.reset();
    }
  };

  return (
    <section
      style={{
        padding: "90px 60px",
        background:
          "linear-gradient(120deg, #73c5e6, #689492)",
        color: "#15484b",
        textAlign: "center",
        fontFamily: "Poppins, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Floating decorative circles */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          filter: "blur(50px)",
          animation: "float 6s ease-in-out infinite",
        }}
      ></div>
      <div
        style={{
          position: "absolute",
          bottom: "10%",
          right: "15%",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.15)",
          filter: "blur(50px)",
          animation: "floatReverse 7s ease-in-out infinite",
        }}
      ></div>

      {/* Content */}
      <h2
        style={{
          fontSize: "42px",
          fontWeight: "800",
          marginBottom: "20px",
          letterSpacing: "1px",
        }}
      >
        Stay Updated on Travel Deals 🌍
      </h2>

      <p
        style={{
          fontSize: "18px",
          marginBottom: "40px",
          maxWidth: "650px",
          margin: "0 auto 40px",
          color: "#15484b",
          lineHeight: "1.7",
        }}
      >
        Subscribe to our newsletter and get exclusive travel deals, destination
        guides, and travel tips delivered right to your inbox.
      </p>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "flex",
          gap: "12px",
          maxWidth: "550px",
          margin: "0 auto",
          flexWrap: "wrap",
          justifyContent: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <input
          type="email"
          placeholder="Enter your email address"
          required
          aria-label="Email address"
          style={{
            flex: "1",
            minWidth: "240px",
            padding: "14px 18px",
            borderRadius: "10px",
            border: "2px solid transparent",
            fontSize: "16px",
            outline: "none",
            transition: "all 0.3s ease",
            boxShadow: "0 0 0 rgba(255,255,255,0)",
          }}
          onFocus={(e) => {
            e.target.style.border = "2px solid #93c5fd";
            e.target.style.boxShadow = "0 0 10px rgba(147,197,253,0.5)";
          }}
          onBlur={(e) => {
            e.target.style.border = "2px solid transparent";
            e.target.style.boxShadow = "none";
          }}
        />
        <button
          type="submit"
          style={{
            background:
              "linear-gradient(135deg, #3b82f6 0%, #2563eb 50%, #1d4ed8 100%)",
            color: "#f0f8f8",
            border: "none",
            padding: "14px 30px",
            borderRadius: "10px",
            fontWeight: "700",
            cursor: "pointer",
            fontSize: "16px",
            letterSpacing: "0.5px",
            boxShadow: "0 6px 20px rgba(37,99,235,0.4)",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-3px)";
            e.target.style.boxShadow = "0 10px 25px rgba(37,99,235,0.6)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 6px 20px rgba(37,99,235,0.4)";
          }}
        >
          Subscribe
        </button>
      </form>

      <style>{`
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

export default Newsletter;
