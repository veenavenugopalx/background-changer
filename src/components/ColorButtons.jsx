import React from "react";

export default function ColorButtons({ onColorChange }) {
  const colors = ["red", "blue", "green", "purple"];

  return (
    <div className="btn-container">
      {colors.map((c) => (
        <button
          key={c}
          className="color-btn"
          style={{
            borderColor: c,
            color: c,
          }}
          onClick={() => onColorChange(c)}
        >
          {c.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
