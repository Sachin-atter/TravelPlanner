const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thanks for your message! We'll get back to you soon.");
    e.target.reset();
  };

  return (
    <section
      style={{
      
        background: "linear-gradient(135deg, #eef2ff, #e0f2fe)",
        fontFamily: "Poppins, sans-serif",
        minHeight: "90vh",
      }}
    >
      {/* Heading */}
      <section
  style={{
    width: "100%",
    height: "420px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    backgroundImage:
      "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url('data:image/jpeg;base64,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')",
    backgroundSize: "cover",
    backgroundPosition: "absolute",
    textAlign: "center",
    color: "white",
    marginBottom: "60px",
  
    
   
  }}
>
  <div
    style={{
     width: "100%",
      height: "100%",
    
      animation: "fadeIn 1.5s ease-in-out",
      padding: "80px",
    }}
  >
    <h1
      style={{
        fontSize: "56px",
        fontWeight: "800",
        marginBottom: "20px",
        letterSpacing: "1px",
        textShadow: "0 4px 10px rgba(0,0,0,0.6)",
      }}
    >
      Contact Us
    </h1>

    <p
      style={{
        fontSize: "20px",
        lineHeight: "1.7",
        opacity: "0.95",
      }}
    >
      Have questions about destinations, bookings, or travel plans?  
      Our team at TravelPlanner is here to help you plan the perfect journey.
      Reach out to us anytime and we’ll assist you with everything you need
      for a smooth and memorable travel experience.
    </p>
  </div>
</section>
      {/* Content */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
          gap: "60px",
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Left Side - Contact Info */}
        <div
          style={{
            background: "linear-gradient(145deg, #ffffff, #dbeafe)",
            borderRadius: "16px",
            padding: "40px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
            transition: "transform 0.4s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h2
            style={{
              color: "#1e3a8a",
              fontSize: "26px",
              fontWeight: "700",
              marginBottom: "20px",
            }}
          >
            Get in Touch
          </h2>

          <p
            style={{
              color: "#334155",
              fontSize: "16px",
              lineHeight: "1.8",
              marginBottom: "25px",
              textAlign: "justify",
            }}
          >
            Have questions? We'd love to hear from you!  
            Our team is always ready to assist you with bookings, travel tips, and
            personalized guidance.  
            Feel free to reach out using the details below or fill out the form,Always Welcome.
          </p>

          {/* CONTACT DETAILS – FIXED ALIGNMENT */}
          <div
            style={{
              background: "linear-gradient(135deg, #ecfdf5, #d1fae5)",
              padding: "25px",
              borderRadius: "12px",
              lineHeight: "1.8",
              boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
            }}
          >
            {[
              { icon: "📧", label: "Email:", value: "support@travelplanner.com" },
              { icon: "📞", label: "Phone:", value: "+91 9876543210" },
              {
                icon: "📍",
                label: "Address:",
                value: " Phase 8A Sector 74,Mohali, Punjab, India",
              },
            ].map((item, i) => (
              <p
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "10px",
                  marginBottom: "10px",
                  color: "#334155",
                  fontSize: "15px",
                }}
              >
                <span style={{ width: "24px", flexShrink: 0 }}>{item.icon}</span>
                <span>
                  <strong>{item.label}</strong> {item.value}
                </span>
              </p>
            ))}
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <form
          onSubmit={handleSubmit}
          style={{
            background: "linear-gradient(145deg, #ffffff, #dbeafe)",
            borderRadius: "16px",
            padding: "40px",
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.1)",
            transition: "transform 0.4s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
        >
          <h2
            style={{
              fontSize: "26px",
              fontWeight: "700",
              color: "#1e3a8a",
              marginBottom: "10px",
              textAlign: "center",
            }}
          >
            Send Us a Message ✉️
          </h2>

          <input
            type="text"
            placeholder="Your Name"
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "15px",
              outline: "none",
              transition: "border-color 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
            onBlur={(e) => (e.target.style.borderColor = "#cbd5e1")}
          />

          <input
            type="email"
            placeholder="Your Email"
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "15px",
              outline: "none",
              transition: "border-color 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
            onBlur={(e) => (e.target.style.borderColor = "#cbd5e1")}
          />

          <textarea
            placeholder="Your Message"
            rows="5"
            required
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #cbd5e1",
              fontSize: "15px",
              fontFamily: "inherit",
              outline: "none",
              resize: "none",
              transition: "border-color 0.3s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#3b82f6")}
            onBlur={(e) => (e.target.style.borderColor = "#cbd5e1")}
          />

          <button
            type="submit"
            style={{
              background: "linear-gradient(135deg, #3b82f6, #2563eb)",
              color: "#fff",
              border: "none",
              padding: "12px",
              borderRadius: "8px",
              fontSize: "16px",
              fontWeight: "600",
              cursor: "pointer",
              boxShadow: "0 6px 15px rgba(59,130,246,0.3)",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "linear-gradient(135deg, #2563eb, #1e40af)";
              e.target.style.transform = "translateY(-3px)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "linear-gradient(135deg, #3b82f6, #2563eb)";
              e.target.style.transform = "translateY(0)";
            }}
          >
            Send Message
          </button>
        </form>
      </div>
      <div>
        <iframe
          title="Location Map"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.2523015253105!2d76.70002177431786!3d30.711306786670097!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390f953f2c31b87d%3A0xcb92bc983a44e9ef!2sSortiq%20Solutions%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1773299394026!5m2!1sen!2sin"
          width="100%"
          height="450"
          style={{ border: 0, marginTop: "60px", borderRadius: "12px" }}
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </section>
    
  );
};

export default Contact;