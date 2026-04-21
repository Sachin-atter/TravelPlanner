import { useState } from "react";
import { Link } from "react-router-dom";

const Register = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeTerms: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [focused, setFocused] = useState(null);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const newErrors = {};

    // Validation
    if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match!";
    }
    if (!formData.agreeTerms) {
      newErrors.agreeTerms = "Please agree to terms and conditions";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      alert(
        `Registration successful for ${formData.firstName} ${formData.lastName}! Please login.`
      );
      setLoading(false);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        agreeTerms: false,
      });
      setErrors({});
    }, 1500);
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background:
          "linear-gradient(135deg, #e0f2fe 0%, #bfdbfe 50%, #93c5fd 100%)",
        padding: "40px 20px",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
          maxWidth: "950px",
          width: "100%",
          borderRadius: "18px",
          overflow: "hidden",
          boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* LEFT SIDE - Branding */}
        <section
          style={{
            background:
              "linear-gradient(135deg, #2563eb 0%, #1e3a8a 60%, #38bdf8 100%)",
            color: "#ffffff",
            padding: "60px 40px",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "80px",
                marginBottom: "25px",
                animation: "float 3s ease-in-out infinite",
                transformStyle: "preserve-3d",
                textShadow: "0 0 20px rgba(255,255,255,0.5)",
              }}
            >
              🌍
            </div>
            <h2
              style={{
                fontSize: "32px",
                fontWeight: "800",
                marginBottom: "15px",
                lineHeight: "1.2",
              }}
            >
              Start Your Adventure!
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#e2e8f0",
                lineHeight: "1.8",
                marginBottom: "25px",
              }}
            >
              Join millions of travelers and unlock exclusive deals, tailored
              itineraries, and seamless booking experiences.
            </p>
            <p style={{ fontSize: "14px", marginTop: "25px" }}>
              Already have an account?
            </p>
            <Link
              to="/login"
              style={{
                display: "inline-block",
                marginTop: "10px",
                color: "#fff",
                textDecoration: "none",
                fontWeight: "600",
                background: "rgba(255,255,255,0.2)",
                border: "2px solid #fff",
                padding: "10px 30px",
                borderRadius: "30px",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "#fff";
                e.target.style.color = "#2563eb";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "rgba(255,255,255,0.2)";
                e.target.style.color = "#fff";
              }}
            >
              Sign In
            </Link>
          </div>

          <style>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-15px); }
            }
            @keyframes slideDown {
              from { opacity: 0; transform: translateY(-10px); }
              to { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </section>

        {/* RIGHT SIDE - Registration Form */}
        <section
          style={{
            background:
              "linear-gradient(145deg, rgba(255,255,255,0.95), rgba(255,255,255,0.85))",
            padding: "50px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ marginBottom: "35px", textAlign: "center" }}>
            <h1
              style={{
                fontSize: "30px",
                fontWeight: "800",
                color: "#1e3a8a",
                marginBottom: "8px",
              }}
            >
              Create Account
            </h1>
            <p style={{ color: "#475569", fontSize: "15px" }}>
              Join us and explore the world your way 
            </p>
          </div>

          <form
            onSubmit={handleRegister}
            style={{ display: "flex", flexDirection: "column", gap: "18px" }}
          >
            {/* Name Fields */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
              }}
            >
              {["firstName", "lastName"].map((field, idx) => (
                <input
                  key={field}
                  type="text"
                  name={field}
                  placeholder={
                    idx === 0 ? "First Name" : "Last Name"
                  }
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  style={{
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border:
                      focused === field
                        ? "2px solid #2563eb"
                        : "2px solid #e2e8f0",
                    fontSize: "14px",
                    backgroundColor:
                      focused === field ? "#eff6ff" : "#ffffff",
                    transition: "all 0.3s ease",
                    boxShadow:
                      focused === field
                        ? "0 0 10px rgba(59,130,246,0.3)"
                        : "none",
                  }}
                  onFocus={() => setFocused(field)}
                  onBlur={() => setFocused(null)}
                />
              ))}
            </div>

            {/* Email */}
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              style={{
                padding: "12px 14px",
                borderRadius: "10px",
                border:
                  focused === "email"
                    ? "2px solid #2563eb"
                    : "2px solid #e2e8f0",
                fontSize: "14px",
                backgroundColor:
                  focused === "email" ? "#eff6ff" : "#ffffff",
                boxShadow:
                  focused === "email"
                    ? "0 0 10px rgba(59,130,246,0.3)"
                    : "none",
                transition: "all 0.3s ease",
              }}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
            />

            {/* Password */}
            {["password", "confirmPassword"].map((field, idx) => (
              <div key={field} style={{ position: "relative" }}>
                <input
                  type={
                    (idx === 0 && showPassword) ||
                    (idx === 1 && showConfirmPassword)
                      ? "text"
                      : "password"
                  }
                  name={field}
                  placeholder={idx === 0 ? "Password" : "Confirm Password"}
                  value={formData[field]}
                  onChange={handleChange}
                  required
                  style={{
                    width: "100%",
                    padding: "12px 45px 12px 14px",
                    borderRadius: "10px",
                    border:
                      focused === field
                        ? "2px solid #2563eb"
                        : "2px solid #e2e8f0",
                    fontSize: "14px",
                    backgroundColor:
                      focused === field ? "#eff6ff" : "#ffffff",
                    boxShadow:
                      focused === field
                        ? "0 0 10px rgba(59,130,246,0.3)"
                        : "none",
                    transition: "all 0.3s ease",
                  }}
                  onFocus={() => setFocused(field)}
                  onBlur={() => setFocused(null)}
                />
                <button
                  type="button"
                  onClick={() =>
                    idx === 0
                      ? setShowPassword(!showPassword)
                      : setShowConfirmPassword(!showConfirmPassword)
                  }
                  style={{
                    position: "absolute",
                    right: "14px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontSize: "18px",
                    opacity: 0.6,
                  }}
                >
                  👁️
                </button>
              </div>
            ))}

            {/* Terms */}
            <label
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "10px",
                fontSize: "13px",
                color: "#475569",
                marginTop: "8px",
                cursor: "pointer",
              }}
            >
              <input
                type="checkbox"
                name="agreeTerms"
                checked={formData.agreeTerms}
                onChange={handleChange}
                required
                style={{
                  marginTop: "4px",
                  width: "18px",
                  height: "18px",
                  cursor: "pointer",
                }}
              />
              <span>
                I agree to the{" "}
                <Link
                  to="#"
                  style={{
                    color: "#2563eb",
                    textDecoration: "none",
                    fontWeight: "600",
                  }}
                >
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  to="#"
                  style={{
                    color: "#2563eb",
                    textDecoration: "none",
                    fontWeight: "600",
                  }}
                >
                  Privacy Policy
                </Link>
              </span>
            </label>

            {/* Error Messages */}
            {Object.keys(errors).length > 0 && (
              <div
                style={{
                  background: "#fee2e2",
                  color: "#991b1b",
                  padding: "12px 14px",
                  borderRadius: "8px",
                  fontSize: "13px",
                  border: "1px solid #fecaca",
                  animation: "slideDown 0.3s ease",
                }}
              >
                {Object.values(errors).map((err, idx) => (
                  <div key={idx}>• {err}</div>
                ))}
              </div>
            )}

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                background: loading
                  ? "linear-gradient(135deg, #9ca3af, #6b7280)"
                  : "linear-gradient(135deg, #3b82f6, #2563eb)",
                color: "#fff",
                border: "none",
                padding: "14px 16px",
                borderRadius: "10px",
                fontSize: "16px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                marginTop: "20px",
                boxShadow: "0 6px 15px rgba(59,130,246,0.4)",
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(-3px)";
                  e.target.style.boxShadow = "0 8px 25px rgba(59,130,246,0.6)";
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 6px 15px rgba(59,130,246,0.4)";
                }
              }}
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>

          {/* Sign In Link */}
          <p
            style={{
              textAlign: "center",
              color: "#475569",
              marginTop: "25px",
              fontSize: "14px",
            }}
          >
            Already have an account?{" "}
            <Link
              to="/login"
              style={{
                color: "#2563eb",
                textDecoration: "none",
                fontWeight: "700",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#1e40af")}
              onMouseLeave={(e) => (e.target.style.color = "#2563eb")}
            >
              Sign in here
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Register;
