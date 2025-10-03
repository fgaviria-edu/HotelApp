import { NavLink } from "react-router-dom";

export default function Menu() {
  return (
    <div className="w3-bar w3-white w3-large">
      <NavLink
        to="/"
        className={({ isActive }) =>
          `w3-bar-item w3-button w3-mobile${isActive ? " w3-red" : ""}`
        }
      >
        <i className="fa fa-bed w3-margin-right"></i>Logo
      </NavLink>
      <NavLink
        to="/rooms" // ✅ corregido
        className={({ isActive }) =>
          `w3-bar-item w3-button w3-mobile${isActive ? " w3-red" : ""}`
        }
      >
        Rooms
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) =>
          `w3-bar-item w3-button w3-mobile${isActive ? " w3-red" : ""}`
        }
      >
        About
      </NavLink>
      <NavLink
        to="/ours" // ✅ corregido
        className={({ isActive }) =>
          `w3-bar-item w3-button w3-mobile${isActive ? " w3-red" : ""}`
        }
      >
        Ours
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) =>
          `w3-bar-item w3-button w3-right w3-light-grey w3-mobile${isActive ? " w3-red" : ""}`
        }
      >
        Book Now
      </NavLink>
    </div>
  );
}
