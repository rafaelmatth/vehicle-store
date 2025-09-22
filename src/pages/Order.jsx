import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import styles from "../styles/Order.module.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { createOrder } from "../api/orderService";

export default function Order() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { token } = useContext(AuthContext);
  const vehicle = state?.vehicle;

  if (!vehicle) {
    return <p>Veículo não encontrado.</p>;
  }

  const handleConfirmPurchase = async () => {
    const orderData = {
      items: [
        {
          vehicleId: vehicle.id,
          quantity: 1
        }
      ]
    };

    try {
      const response = await createOrder(orderData, token);
      console.log("Pedido criado com sucesso:", response.data);
      // Redireciona para uma página de confirmação ou pedidos
      navigate("/orders");
    } catch (error) {
      console.error("Erro ao criar pedido:", error.response?.data || error.message);
      alert("Não foi possível finalizar a compra. Tente novamente.");
    }
  };

  return (
    <div className={styles.container}>
      <Navbar />
      <section className={styles.orderSection}>
        <h1 className={styles.title}>Finalizar Compra</h1>
        <img src={vehicle.image} alt={vehicle.model} className={styles.image} />
        <div className={styles.details}>
          <p><strong>Veículo:</strong> {vehicle.make} {vehicle.model}</p>
          <p><strong>Ano:</strong> {vehicle.year}</p>
          <p><strong>Quilometragem:</strong> {vehicle.mileage} km</p>
          <p><strong>Descrição:</strong> {vehicle.description}</p>
          <p className={styles.price}>R$ {vehicle.price.toLocaleString()}</p>
        </div>
        <button className={styles.btnComprar} onClick={handleConfirmPurchase}>
          Confirmar Compra
        </button>
      </section>
      <Footer />
    </div>
  );
}