import React, { useEffect } from "react";

const TestAPI = () => {
  useEffect(() => {
    fetch("http://localhost:5000/api/destinations")
      .then((res) => res.json())
      .then((data) => console.log("Backend response:", data))
      .catch((err) => console.error("Error connecting to backend:", err));
  }, []);

  return <h2>Check your console for backend response </h2>;
};

export default TestAPI;