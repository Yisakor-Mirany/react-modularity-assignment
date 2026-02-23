import React from "react";

export function Button({ label }) {
  return (
    <button
      style={{
        padding: "10px",
        marginTop: "10px",
        backgroundColor: "#61dafb",
        border: "none",
        cursor: "pointer"
      }}
      onClick={() => alert(label)}
    >
      {label}
    </button>
  );
}