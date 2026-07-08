import { useState } from "react";
import LoginAdmin from "./components/LoginAdmin.jsx";
import PanelAdmin from "./components/PanelAdmin.jsx";

export default function App() {
  const [usuarioActivo, setUsuarioActivo] = useState(null);

  if (!usuarioActivo) {
    return <LoginAdmin onLoginCorrecto={setUsuarioActivo} />;
  }

  return <PanelAdmin usuarioActivo={usuarioActivo} onCerrarSesion={() => setUsuarioActivo(null)} />;
}
