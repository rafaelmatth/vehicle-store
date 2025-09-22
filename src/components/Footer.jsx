import "../styles/components.css";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        © {new Date().getFullYear()} AutoEcommerce. Todos os direitos reservados.
      </p>
    </footer>
  );
}
