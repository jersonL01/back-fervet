import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminLayout from "./layouts/AdminLayout";
import Panel from "./page/Panel";
import User from "./page/User";
import Mascotas from "./page/Mascotas";
import Configuracion from "./page/Configuracion";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Panel />} />
          <Route path="/user" element={<User />} />
          <Route path="/mascotas" element={<Mascotas />} />
          <Route path="/configuracion" element={<Configuracion />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;