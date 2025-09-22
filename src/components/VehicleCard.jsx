import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext"; 
import "../styles/components.css";

function VehicleCard({ vehicle }) {
  const { token } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleBuyClick = () => {
    if (token) {
      navigate("/order", { state: { vehicle } });
    } else {
      navigate("/login");
    }
  };

  return (
    <div className="card">
      <img
        src={vehicle.image}
        alt={vehicle.model}
        className="cardImg"
      />
      <div className="cardContent">
        <h3>{vehicle.make} {vehicle.model}</h3>
        <p><strong>Ano:</strong> {vehicle.year}</p>
        <p><strong>Preço:</strong> R$ {vehicle.price.toLocaleString()}</p>
        <button className="btnPrimary" onClick={handleBuyClick}>Comprar</button>
      </div>
    </div>
  );
}

export default VehicleCard;