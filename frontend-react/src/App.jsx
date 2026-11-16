import Alumnos from "./pages/Alumnos";
import Docentes from "./pages/Docentes";
import Materias from "./pages/Materias";
import Inicio from "./pages/Inicio";
import Login from "./pages/Login"
import FAQ from "./pages/FAQ";
import { Routes, Route } from "react-router-dom";
import LayoutPrincipal from "./layouts/LayoutPrincipal";
import RutaProtegida from "./components/RutaProtegoda";
// import SelectorTema from "./components/SelectorTema";


function App() {

  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<RutaProtegida />}>
        <Route path="/" element={<LayoutPrincipal />}>
          <Route index element={<Inicio />} />
          <Route path="alumnos" element={<Alumnos />} />
          <Route path="docentes" element={<Docentes />} />
          <Route path="materias" element={<Materias />} />
          <Route path="ayuda" element={<FAQ />} />
        </Route>
      </Route>
    </Routes>
  )
}
export default App