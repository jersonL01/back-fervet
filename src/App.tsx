import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase";
import AdminLayout from "./layouts/AdminLayout";
import Login from "./page/auth/login/Login";
import Register from "./page/auth/register/Register";
import Panel from "./page/Panel";
import User from "./page/User";
import Mascotas from "./page/Mascotas";
import Clientes from "./page/Clientes";
import Reservas from "./page/Reservas";
import Consultas from "./page/Consultas";
import Inventario from "./page/Inventario";
import Finanzas from "./page/Finanzas";
import Recordatorios from "./page/Recordatorios";
import Hospitalizados from "./page/Hospitalizados";
import Configuracion from "./page/Configuracion";

function PrivateRoute({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setAuthenticated(!!data.session);
      setLoading(false);
    });
  }, []);

  if (loading) return <div>Cargando...</div>;

  return authenticated ? children : <Navigate to="/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/panel" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          element={
            <PrivateRoute>
              <AdminLayout />
            </PrivateRoute>
          }
        >
          <Route path="/panel" element={<Panel />} />
          <Route path="/user" element={<User />} />
          <Route path="/mascotas" element={<Mascotas />} />
          <Route path="/clientes" element={<Clientes />} />
          <Route path="/agregar-cliente" element={<Clientes />} />
          <Route path="/consultas" element={<Consultas />} />
          <Route path="/reservas" element={<Reservas />} />
          <Route path="/hospitalizados" element={<Hospitalizados />} />
          <Route path="/inventario" element={<Inventario />} />
          <Route path="/finanzas" element={<Finanzas />} />
          <Route path="/recordatorios" element={<Recordatorios />} />
          <Route path="/configuracion" element={<Configuracion />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;