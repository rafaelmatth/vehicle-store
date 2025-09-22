import { useState } from "react";
import { login } from "../api/authService";
import { useAuth } from "../hooks/useAuth";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/forms.css";


function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const { login: loginContext } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await login(form);
      console.log("Login bem-sucedido:", data);
      loginContext(data);
      navigate("/vehicles");
    } catch (err) {
      setError(err.response?.data?.error || "Credenciais inválidas");
    }
  };

  return (
    <>
      <Navbar />
      <div className="formWrapper">
        <section className="formContainer">
          <h2 className="formTitle">Login</h2>
          <form onSubmit={handleSubmit} className="form">
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              value={form.email}
              onChange={handleChange}
              required
            />
            <input
              type="password"
              name="password"
              placeholder="Senha"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button type="submit" className="btnPrimary">Entrar</button>
          </form>
          <Link to="/register"><p>Registrar</p></Link>
          {error && <p className="errorText">{error}</p>}
        </section>
      </div>
      <Footer />
    </>

  );
}

export default Login;
