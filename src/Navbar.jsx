import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

function Navbar() {
  const links = ["Home", "About", "Contact"];
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function handleTheme() {
    setTheme((currentTheme) =>
      currentTheme === "light" ? "dark" : "light",
    );
  }

  return (
    <header className="navbar">
      <nav className="navbar__nav" aria-label="Main navigation">
        <NavLink className="navbar__brand" to="/">
          <span className="brand-logo" aria-hidden="true">●</span>
          <span>Weatherly</span>
        </NavLink>

        <div className="nav-links" aria-label="Main navigation">
          {links.map((link) => (
            <NavLink
              key={link}
              to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
              className={({ isActive }) =>
                `nav-link${isActive ? " active" : ""}`
              }
            >
              {link.charAt(0).toUpperCase() + link.slice(1)}
            </NavLink>
          ))}
        </div>

        <button
          className="icon-button"
          type="button"
          onClick={handleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
        >
          <span aria-hidden="true">{theme === "light" ? "🌙" : "☀️"}</span>
        </button>
      </nav>
    </header>
  );
}

export default Navbar;