import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api"; // make sure src/api.js exists and exports axios instance

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [focused, setFocused] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  //  Handle Login with backend
  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await API.post("/auth/login", { email, password });
      const { token, user } = res.data;

      // Save login details
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      alert(`Login successful for ${email}`);
      navigate("/admin"); //  redirect to admin dashboard
    } catch (error) {
      console.error("Login error:", error);
      alert("Invalid credentials or server error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #eef2ff, #e0f2fe)",
        padding: "40px 20px",
        fontFamily: "Poppins, sans-serif",
      }}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          maxWidth: "950px",
          width: "100%",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
        }}
      >
        {/* LEFT SIDE - Branding */}
        <section
          style={{
            background:
              "linear-gradient(135deg, #2563eb 0%, #1e40af 50%, #7dd3fc 100%)",
            color: "#fff",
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
              }}
            >
              Welcome Back Traveler!
            </h2>
            <p
              style={{
                fontSize: "16px",
                color: "#e2e8f0",
                lineHeight: "1.8",
                marginBottom: "25px",
              }}
            >
              Sign in to continue your journey and access exclusive travel
              offers, saved destinations, and booking history.
            </p>
            <p style={{ fontSize: "14px", marginTop: "25px" }}>
              New to TravelPlanner?
            </p>
            <Link
              to="/register"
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
              Create Account
            </Link>
          </div>

          <style>{`
            @keyframes float {
              0%, 100% { transform: translateY(0px); }
              50% { transform: translateY(-15px); }
            }
          `}</style>
        </section>

        {/* RIGHT SIDE - Login Form */}
        <section
          style={{
            backgroundColor: "#ffffff",
            padding: "50px 40px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <div style={{ marginBottom: "40px", textAlign: "center" }}>
            <h1
              style={{
                fontSize: "30px",
                fontWeight: "700",
                color: "#1e3a8a",
                marginBottom: "8px",
              }}
            >
              Sign In
            </h1>
            <p style={{ color: "#64748b", fontSize: "15px" }}>
              Enter your credentials to continue
            </p>
          </div>

          <form
            onSubmit={handleLogin}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "18px",
            }}
          >
            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{
                padding: "14px 16px",
                borderRadius: "8px",
                border:
                  focused === "email"
                    ? "2px solid #2563eb"
                    : "2px solid #e2e8f0",
                fontSize: "15px",
                transition: "all 0.3s ease",
                outline: "none",
                backgroundColor:
                  focused === "email" ? "#eff6ff" : "#ffffff",
              }}
              onFocus={() => setFocused("email")}
              onBlur={() => setFocused(null)}
            />

            {/* Password */}
            <div style={{ position: "relative" }}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: "100%",
                  padding: "14px 45px 14px 16px",
                  borderRadius: "8px",
                  border:
                    focused === "password"
                      ? "2px solid #2563eb"
                      : "2px solid #e2e8f0",
                  fontSize: "15px",
                  transition: "all 0.3s ease",
                  outline: "none",
                  backgroundColor:
                    focused === "password" ? "#eff6ff" : "#ffffff",
                }}
                onFocus={() => setFocused("password")}
                onBlur={() => setFocused(null)}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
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

            {/* Remember + Forgot */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "14px",
                marginTop: "5px",
              }}
            >
              <label
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  cursor: "pointer",
                  color: "#475569",
                  fontWeight: "500",
                }}
              >
                <input type="checkbox" style={{ cursor: "pointer" }} />
                Remember me
              </label>
              <Link
                to="#"
                style={{
                  color: "#2563eb",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#1e40af")}
                onMouseLeave={(e) => (e.target.style.color = "#2563eb")}
              >
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              style={{
                background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                color: "#fff",
                border: "none",
                padding: "14px 16px",
                borderRadius: "8px",
                fontSize: "16px",
                fontWeight: "700",
                cursor: loading ? "not-allowed" : "pointer",
                transition: "all 0.3s ease",
                marginTop: "15px",
                boxShadow: "0 6px 15px rgba(59,130,246,0.4)",
                opacity: loading ? 0.7 : 1,
              }}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(-3px)";
                  e.target.style.boxShadow = "0 12px 25px rgba(59,130,246,0.6)";
                }
              }}
              onMouseLeave={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "0 6px 15px rgba(59,130,246,0.4)";
                }
              }}
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          {/* Divider */}
          <div
            style={{
              textAlign: "center",
              margin: "30px 0",
              position: "relative",
            }}
          >
            <div
              style={{
                height: "1px",
                backgroundColor: "#e2e8f0",
                width: "100%",
              }}
            ></div>
            <span
              style={{
                position: "absolute",
                top: "-12px",
                left: "50%",
                transform: "translateX(-50%)",
                backgroundColor: "#ffffff",
                padding: "0 12px",
                color: "#94a3b8",
                fontSize: "14px",
                fontWeight: "600",
              }}
            >
              OR
            </span>
          </div>

          <p
            style={{
              textAlign: "center",
              color: "#475569",
              fontSize: "15px",
            }}
          >
            Don’t have an account?{" "}
            <Link
              to="/register"
              style={{
                color: "#2563eb",
                fontWeight: "700",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#1e40af")}
              onMouseLeave={(e) => (e.target.style.color = "#2563eb")}
            >
              Sign up here
            </Link>
          </p>
        </section>
      </div>
    </main>
  );
};

export default Login;