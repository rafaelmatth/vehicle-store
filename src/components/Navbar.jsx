import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/components.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="logo">🚗 AutoEcommerce</div>
      <nav className="navLinks">
        <Link to="/" className="navLink">Início</Link>
        <Link to="/vehicles" className="navLink">Veículos</Link>
        {/* <Link to="/orders" className="navLink">Meus Pedidos</Link> */}
        {/* <Link to="/login" className="navButton">Entrar</Link> */}
      </nav>
    </header>
  );
}
  