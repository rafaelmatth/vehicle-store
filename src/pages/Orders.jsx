import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { getOrders } from "../api/orderService";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import styles from "../styles/Orders.module.css";

export default function Orders() {
  const { token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await getOrders(token);
        setOrders(response.data);
      } catch (error) {
        console.error("Erro ao buscar pedidos:", error.response?.data || error.message);
      }
    };

    fetchOrders();
  }, [token]);

  return (
    <div className={styles.container}>
      <Navbar />
      <section className={styles.ordersSection}>
        <h1 className={styles.title}>Meus Pedidos</h1>
        {orders.length === 0 ? (
          <p className={styles.empty}>Nenhum pedido encontrado.</p>
        ) : (
          orders.map((order) => (
            <div key={order.id} className={styles.orderCard}>
              <div className={styles.orderHeader}>
                <p>Status: <strong>{order.status}</strong></p>
                <p>Data: {new Date(order.createdAt).toLocaleDateString()}</p>
              </div>

              <div className={styles.vehicleInfo}>
                {order.OrderItems.map((item) => (
                  <div key={item.id} className={styles.vehicleItem}>
                    <img src={item.Vehicle.image} alt={item.Vehicle.model} className={styles.vehicleImage} />
                    <div className={styles.vehicleDetails}>
                      <h3>{item.Vehicle.make} {item.Vehicle.model}</h3>
                      <p><strong>Ano:</strong> {item.Vehicle.year}</p>
                      <p><strong>Preço:</strong> R$ {item.price.toLocaleString()}</p>
                      <p><strong>Quantidade:</strong> {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </div>

              <p className={styles.total}>Total do pedido: R$ {order.total.toLocaleString()}</p>
            </div>
          ))
        )}
      </section>
      <Footer />
    </div>
  );
}