import "../styles/components.css";

function VehicleCard({ vehicle }) {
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
        <button className="btnPrimary">Comprar</button>
      </div>
    </div>
  );
}

export default VehicleCard;
