import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import VehicleCard from "../components/VehicleCard";
import "../styles/layout.css";

function Vehicles() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/vehicles")
      .then(res => res.json())
      .then(data => setVehicles(data));
  }, []);

  return (
    <div>
      <Navbar />
      <section className="container">
        <h2>Catálogo de Veículos</h2>
        <div className="grid">
          {vehicles.map(v => <VehicleCard key={v.id} vehicle={v} />)}
        </div>
      </section>
    </div>
  );
}

export default Vehicles;
