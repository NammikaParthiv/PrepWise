import { useState } from "react";

function AuthAppearanceControl({ opacity, onChange }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div className="absolute bottom-2 right-3 z-10 w-24" style={{ opacity: hovered ? 1 : opacity / 100 }} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
      <input
        id="auth-opacity"
        type="range"
        aria-label="Opacity"
        min="0"
        max="100"
        step="1"
        value={opacity}
        onChange={(event) => onChange(Number(event.target.value))}
        className="block w-full cursor-pointer accent-blue-400"
      />
    </div>
  );
}

export default AuthAppearanceControl;
