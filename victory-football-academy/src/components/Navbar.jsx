import { routes } from "../utils/routes.js";

function Navbar({ activePage, onNavigate }) {
  return (
    <nav className="navbar" aria-label="Main navigation">
      {routes.map((route) => (
        <button
          className={activePage === route.id ? "active" : ""}
          key={route.id}
          onClick={() => onNavigate(route.id)}
          type="button"
        >
          {route.label}
        </button>
      ))}
    </nav>
  );
}

export default Navbar;
