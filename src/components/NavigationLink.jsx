import { NavLink } from "react-router-dom";

const getStyle = ({ isActive }) => ({
  textDecoration: isActive ? "underline" : "none",
  padding: "8px 14px",
  borderRadius: "6px",
  color: isActive ? "white" : "#333",
  backgroundColor: isActive ? "#007bff" : "transparent",
  fontWeight: isActive ? "bold" : "normal",
});

const styles = {
  nav: {
    display: "flex",
    gap: "15px",
    padding: "10px 20px",
    background: "#f5f5f5",
  },
};
const NavigationLink = () => {
  return (
    <nav style={styles.nav}>
      <NavLink to="/" style={getStyle}>
        Home
      </NavLink>

      <NavLink to="/services" style={getStyle}>
        Services
      </NavLink>

      <NavLink to="/contact" style={getStyle}>
        Contact
      </NavLink>

      <NavLink to="/about" style={getStyle}>
        About
      </NavLink>
    </nav>
  );
};

export default NavigationLink;
