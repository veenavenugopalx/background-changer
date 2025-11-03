import React, { useState } from "react";
import ColorButtons from "./components/ColorButtons";
import "./index.css";

export default function App() {
  const [color, setColor] = useState("green"); // default color

  const changeColor = (newColor) => setColor(newColor);

  return (
    <div className="app" style={{ backgroundColor: color }}>
      <h1>Background Color Changer</h1>
      <ColorButtons onColorChange={changeColor} />
    </div>
  );
}
