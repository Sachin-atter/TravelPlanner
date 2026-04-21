import { FaFacebookF, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #3b82f6 100%)",
        color: "#e2e8f0",
        padding: "80px 60px 40px",
        fontFamily: "Poppins, sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative circles */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: "140px",
          height: "140px",
          background: "rgba(59,130,246,0.25)",
          borderRadius: "50%",
          filter: "blur(70px)",
          animation: "float 6s ease-in-out infinite",
        }}
      ></div>

      <div
        style={{
          position: "absolute",
          bottom: "5%",
          right: "10%",
          width: "180px",
          height: "180px",
          background: "rgba(147,197,253,0.2)",
          borderRadius: "50%",
          filter: "blur(80px)",
          animation: "floatReverse 7s ease-in-out infinite",
        }}
      ></div>

      <div style={{ maxWidth: "1200px", margin: "0 auto", position: "relative", zIndex: 2 }}>
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "40px",
            marginBottom: "50px",
          }}
        >
          {/* Brand Section */}
          <article>
            <Link to="/" style={{ textDecoration: "none" }}>
              <h3
                style={{
                  color: "#60a5fa",
                  fontWeight: "800",
                  marginBottom: "20px",
                  fontSize: "24px",
                }}
              >
                TravelPlanner
              </h3>
            </Link>

            <p
              style={{
                lineHeight: "1.8",
                marginBottom: "25px",
                color: "#f1f5f9",
                fontSize: "15px",
                textAlign: "justify",
              }}
            >
              Your ultimate travel companion for discovering amazing destinations and
              creating unforgettable memories around the world. We are here for you always.
            </p>

            {/* Social Icons */}
            <nav style={{ display: "flex", gap: "20px" }}>
              {[
                { icon: <FaFacebookF />, link: "https://www.facebook.com/" },
                { icon: <FaTwitter />, link: "https://x.com/" },
                { icon: <FaInstagram />, link: "https://www.instagram.com/" },
                { icon: <FaYoutube />, link: "https://www.youtube.com/" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ textDecoration: "none" }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "34px",
                      height: "34px",
                      borderRadius: "50%",
                      backgroundColor: "#ffffff",
                      color: "#2563eb",
                      fontSize: "16px",
                    }}
                  >
                    {social.icon}
                  </span>
                </a>
              ))}
            </nav>
          </article>

          {/* Quick Links */}
          <nav>
            <h4
              style={{
                color: "#f8fafc",
                fontWeight: "700",
                marginBottom: "20px",
                fontSize: "18px",
                textAlign: "justify",
                marginleft: "60px",
              }}
            >
              Quick Links
            </h4>

            <ul style={{ listStyle: "none", textAlign: "justify", marginleft: "60px", padding: 0 }}>
              {[
                { name: "Home", path: "/" },
                { name: "About Us", path: "/about" },
                { name: "Services", path: "/services" },
                { name: "Contact", path: "/contact" },
              ].map((item, i) => (
                <li key={i} style={{ marginBottom: "12px" }}>
                  <Link
                    to={item.path}
                    style={{
                      color: "#e2e8f0",
                      textDecoration: "none",
                    }}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Resources */}
          <nav>
            <h4
              style={{
                color: "#f8fafc",
                fontWeight: "700",
                marginBottom: "20px",
                fontSize: "18px",
                textAlign: "justify",
              }}
            >
              Resources
            </h4>

            <ul style={{ listStyle: "none", textAlign: "justify", padding: 0 }}>
              {[
                { name: "Travel Blog", path: "/blog" },
                { name: "Travel Guides", path: "/guides" },
                { name: "FAQ", path: "/faq" },
                { name: "Privacy Policy", path: "/privacy" },
              ].map((res, i) => (
                <li key={i} style={{ marginBottom: "12px" }}>
                  <Link
                    to={res.path}
                    style={{
                      color: "#e2e8f0",
                      textDecoration: "none",
                    }}
                  >
                    {res.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          
         {/* Contact */}
<address style={{ fontStyle: "normal" }}>
  <h4
    style={{
      color: "#f8fafc",
      fontWeight: "700",
      marginBottom: "20px",
      fontSize: "18px",
      textAlign: "justify",
    }}
  >
    Contact Info
  </h4>

  <ul style={{ listStyle: "none", textAlign: "justify", padding: 0 }}>
    
    {/* Email */}
    <li style={{ marginBottom: "12px" }}>
      📧{" "}
      <a
        href="mailto:support@gmail.com"
        style={{ color: "#cbd5f5", textDecoration: "none" }}
      >
        support@gmail.com
      </a>
    </li>

    {/* Phone */}
    <li style={{ marginBottom: "12px" }}>
      📞{" "}
      <a
        href="tel:+919876543210"
        style={{ color: "#cbd5f5", textDecoration: "none" }}
      >
        +91 9876543210
      </a>
    </li>

    {/* Location */}
    <li style={{ marginBottom: "12px" }}>
      📍{" "}
      <a
        href="https://maps.app.goo.gl/HksEZPdoxNy4XYfMA"
        target="_blank"
        rel="noopener noreferrer"
        style={{ color: "#cbd5f5", textDecoration: "none" }}
      >
        Mohali, Punjab, India
      </a>
    </li>

  </ul>
</address>
        </section>
          
          

        <hr style={{ borderColor: "#334155", marginBottom: "25px" }} />

        <div style={{ textAlign: "center", color: "#cbd5e1", fontSize: "14px" }}>
          <p>
            © 2026 <span style={{ color: "#60a5fa" }}>TravelPlanner</span>. All rights
            reserved.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%,100%{transform:translateY(0px)}
          50%{transform:translateY(-15px)}
        }
        @keyframes floatReverse {
          0%,100%{transform:translateY(0px)}
          50%{transform:translateY(15px)}
        }
      `}</style>
    </footer>
  );
};

export default Footer;