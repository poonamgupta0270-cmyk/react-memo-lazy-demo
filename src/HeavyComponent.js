import React from "react";

const HeavyComponent = () => {
  console.log("🔥 HeavyComponent rendered");

  // Simulate heavy UI
  let total = 0;
  for (let i = 0; i < 100000000; i++) {
    total += i;
  }

  return (
    <div style={{ background: "#f2f2f2", padding: "20px" }}>
      <h2>Heavy Component</h2>
      <p>This component is expensive to render.</p>
    </div>
  );
};

// React.memo prevents unnecessary re-renders
export default React.memo(HeavyComponent);
