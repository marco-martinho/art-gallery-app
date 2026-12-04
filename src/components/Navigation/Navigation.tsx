import { NavLink } from "react-router";
import type { Theme } from "../../types";
import "./Navigation.css";

type NavigationProps = {
  theme: Theme;
  onToggleTheme: () => void;
};

export default function Navigation({ theme, onToggleTheme }: NavigationProps) {
  return (
    <nav className="main-navigation">
      <NavLink to="/" end>
        Spotlight
      </NavLink>

      <NavLink to="/art-pieces">Gallery</NavLink>

      <NavLink to="/epoch">Epoch</NavLink>
      <NavLink to="/favorites">Favorites</NavLink>

      <div className="theme-toggle">
        <button
          type="button"
          className="theme-switch"
          role="switch"
          aria-checked={theme === "dark"}
          aria-label="Toggle theme"
          onClick={onToggleTheme}
        >
          <span className="theme-switch-label">
            {theme === "dark" ? "Dark Theme" : "Light Theme"}
          </span>
          <span className="theme-switch-thumb" />
        </button>
      </div>
    </nav>
  );
}
