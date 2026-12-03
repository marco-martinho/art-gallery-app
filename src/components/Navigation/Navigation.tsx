import { NavLink } from "react-router";
import "./Navigation.css";

export default function Navigation() {
  return (
    <nav className="main-navigation">
      <NavLink to="/" end>
        Spotlight
      </NavLink>

      <NavLink to="/art-pieces">Gallery</NavLink>

      <NavLink to="/epoch">Epoch</NavLink>
      <NavLink to="/favorites">Favorites</NavLink>
    </nav>
  );
}
