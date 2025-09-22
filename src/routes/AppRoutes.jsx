import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Vehicles from "../pages/Vehicles";
import VehicleCreate from "../pages/VehicleCreate";
import Login from "../pages/Login";
import Register from "../pages/Register";
import Orders from "../pages/Orders";
import Order from "../pages/Order";
import { PrivateRoute } from "./PrivateRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/vehicles" element={<Vehicles />} />
        <Route
          path="/vehicles/create"
          element={
            <PrivateRoute>
              <VehicleCreate />
            </PrivateRoute>
          }
        />
        <Route
          path="/order"
          element={
            <PrivateRoute>
              <Order />
            </PrivateRoute>
          }
        />
        <Route
          path="/orders"
          element={
            <PrivateRoute>
              <Orders />
            </PrivateRoute>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;
