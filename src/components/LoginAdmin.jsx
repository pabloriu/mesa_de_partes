import { useState } from "react";

const CREDENCIALES_ADMIN = {
  usuario: "admin",
  password: "admin123",
};

export default function LoginAdmin({ onLoginCorrecto }) {
  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  function iniciarSesion(evento) {
    evento.preventDefault();

    if (!usuario.trim() || !password.trim()) {
      setMensaje("Ingrese usuario y contrasena para acceder al panel administrativo.");
      return;
    }

    const credencialesCorrectas =
      usuario.trim() === CREDENCIALES_ADMIN.usuario && password === CREDENCIALES_ADMIN.password;

    if (!credencialesCorrectas) {
      setMensaje("Usuario o contrasena incorrectos.");
      return;
    }

    setMensaje("");
    onLoginCorrecto({
      usuario: CREDENCIALES_ADMIN.usuario,
      nombre: "Secretaria de Facultad",
      rol: "Encargado de Mesa de Partes",
    });
  }

  return (
    <main className="login-page">
      <section className="login-layout" aria-labelledby="titulo-login">
        <div className="login-brand">
          <div className="brand-mark" aria-hidden="true">
            MP
          </div>
          <p className="eyebrow">Panel administrativo</p>
          <h1 id="titulo-login">Mesa de Partes</h1>
          <p>
            Registro institucional de informes academicos presentados fisicamente por alumnos.
          </p>

          <div className="brand-details" aria-label="Modulo administrativo">
            <div>
              <span>Modulo</span>
              <strong>Recepcion de Informes</strong>
            </div>
            <div>
              <span>Estado inicial</span>
              <strong>RECIBIDO</strong>
            </div>
          </div>
        </div>

        <div className="login-card">
          <div className="login-card-header">
            <p className="eyebrow">Acceso restringido</p>
            <h2>Iniciar sesion</h2>
            <p className="login-copy">Ingrese sus credenciales para acceder al panel.</p>
          </div>

          {mensaje && (
            <div className="message error" role="alert">
              {mensaje}
            </div>
          )}

          <form className="login-form" onSubmit={iniciarSesion} noValidate>
            <label>
              Usuario
              <input
                value={usuario}
                onChange={(evento) => setUsuario(evento.target.value)}
                placeholder="Ingrese su usuario"
                autoComplete="username"
              />
            </label>

            <label>
              Contrasena
              <input
                type="password"
                value={password}
                onChange={(evento) => setPassword(evento.target.value)}
                placeholder="Ingrese su contrasena"
                autoComplete="current-password"
              />
            </label>

            <button className="primary-button login-button" type="submit">
              <span aria-hidden="true">Ingresar</span>
              Ingresar al panel
            </button>
          </form>

          <p className="login-note">Credenciales de prueba: admin / admin123</p>
        </div>
      </section>
    </main>
  );
}
