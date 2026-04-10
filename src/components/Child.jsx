import React from "react";

const Child = React.memo(({ label }) => {
  console.log(`🔁 Child ${label} rendered`);
  return (
    <div>
      <div>Child {label}</div>
    </div>
  );
});

export default Child;
