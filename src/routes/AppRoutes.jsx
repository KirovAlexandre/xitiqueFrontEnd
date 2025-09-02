import { Routes, Route } from "react-router-dom";
import CreateGroup from "../pages/CreateGroup/CreateGroup";
import Home from "../pages/Home/Home";
import Perfil from "../pages/Perfil/Perfil";
import GruposPage from "../pages/GroupList/GroupList";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/createGroup" element={<CreateGroup />} />
      <Route path="/home" element={<Home />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/listGroup" element={<GruposPage/>}/>
    </Routes>
  );
}
