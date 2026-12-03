import type { ColorPaletteProps } from "../../types";
import "./ColorPalette.css";

export default function ColorPalette({ colors }: ColorPaletteProps) {
  return (
    <div className="color-palette">
      {colors.map((color) => (
        <span key={color} style={{ backgroundColor: color }} title={color} />
      ))}
    </div>
  );
}
