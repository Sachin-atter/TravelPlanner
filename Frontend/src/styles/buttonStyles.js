// Reusable button styles for consistent UI across the app

export const primaryButtonStyle = {
  background: "linear-gradient(135deg, #3b82f6, #2563eb)",
  color: "#fff",
  border: "none",
  padding: "12px 28px",
  borderRadius: "8px",
  fontSize: "15px",
  fontWeight: "700",
  cursor: "pointer",
  transition: "all 0.3s ease",
  boxShadow: "0 6px 15px rgba(59,130,246,0.4)",
};

export const secondaryButtonStyle = {
  background: "rgba(55,65,81,0.6)",
  color: "#fff",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  fontSize: "15px",
  fontWeight: "600",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

export const dangerButtonStyle = {
  background: "linear-gradient(135deg, #ef4444, #dc2626)",
  color: "#fff",
  border: "none",
  padding: "10px 20px",
  borderRadius: "8px",
  fontWeight: "700",
  cursor: "pointer",
  transition: "all 0.3s ease",
};

// Hover handlers
export const handlePrimaryButtonHover = (element, isHover) => {
  if (isHover) {
    element.style.transform = "translateY(-3px)";
    element.style.boxShadow = "0 12px 25px rgba(59,130,246,0.6)";
  } else {
    element.style.transform = "translateY(0)";
    element.style.boxShadow = "0 6px 15px rgba(59,130,246,0.4)";
  }
};

export const handleSecondaryButtonHover = (element, isHover) => {
  if (isHover) {
    element.style.background = "rgba(55,65,81,1)";
    element.style.transform = "translateY(-2px)";
    element.style.boxShadow = "0 6px 20px rgba(59,130,246,0.3)";
  } else {
    element.style.background = "rgba(55,65,81,0.6)";
    element.style.transform = "translateY(0)";
    element.style.boxShadow = "none";
  }
};

export const handleDangerButtonHover = (element, isHover) => {
  if (isHover) {
    element.style.transform = "translateY(-2px)";
    element.style.boxShadow = "0 8px 25px rgba(239,68,68,0.4)";
  } else {
    element.style.transform = "translateY(0)";
    element.style.boxShadow = "none";
  }
};
