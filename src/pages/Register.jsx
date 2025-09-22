import { useState } from "react";
import { register } from "../api/authService";
import { useNavigate } from "react-router-dom";
import "../styles/forms.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";


function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.error || "Erro ao registrar");
    }
  };

  return (
    <>
      <Navbar />
      <div className="formWrapper">
        <section className="formContainer">
          <h2>Registrar</h2>
          <form className="form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="username"
              placeholder="Nome"
              value={form.username}
              onChange={handleChange}
              required
            />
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
            <button className="btnPrimary" type="submit">Registrar</button>
          </form>
          {error && <p className="errorText">{error}</p>}
        </section>
      </div>
      <Footer />
    </>
  );
}

export default Register;
