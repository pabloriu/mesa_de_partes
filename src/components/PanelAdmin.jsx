import { useEffect, useMemo, useState } from "react";
import Auditoria from "./Auditoria.jsx";
import BandejaTramites from "./BandejaTramites.jsx";
import BuscarExpediente from "./BuscarExpediente.jsx";
import DerivarExpediente from "./DerivarExpediente.jsx";
import DetalleExpediente from "./DetalleExpediente.jsx";
import RecepcionInforme from "./RecepcionInforme.jsx";
import ValidarDocumentacion from "./ValidarDocumentacion.jsx";

const EXPEDIENTES_KEY = "mesaPartesExpedientes";
const AUDITORIA_KEY = "mesaPartesAuditoria";

const OPCIONES_MENU = [
  { id: "registrar", texto: "Registrar recepcion" },
  { id: "validar", texto: "Validar documentacion" },
  { id: "bandeja", texto: "Bandeja de tramites pendientes" },
  { id: "buscar", texto: "Buscar expediente" },
  { id: "detalle", texto: "Consultar informacion del expediente" },
  { id: "derivar", texto: "Derivar expediente" },
  { id: "notificar", texto: "Notificar comision" },
  { id: "auditoria", texto: "Auditoria" },
];

function leerStorage(clave) {
  try {
    const valor = localStorage.getItem(clave);
    return valor ? JSON.parse(valor) : [];
  } catch {
    return [];
  }
}

function fechaHoraActual() {
  const ahora = new Date();
  return {
    fecha: new Intl.DateTimeFormat("es-PE", { dateStyle: "short" }).format(ahora),
    hora: new Intl.DateTimeFormat("es-PE", { timeStyle: "short" }).format(ahora),
  };
}

export default function PanelAdmin({ usuarioActivo, onCerrarSesion }) {
  const [vistaActiva, setVistaActiva] = useState("registrar");
  const [expedientes, setExpedientes] = useState(() => leerStorage(EXPEDIENTES_KEY));
  const [auditoria, setAuditoria] = useState(() => leerStorage(AUDITORIA_KEY));
  const [expedienteSeleccionadoId, setExpedienteSeleccionadoId] = useState("");
  const [mensajePanel, setMensajePanel] = useState("");

  const expedienteSeleccionado = useMemo(
    () => expedientes.find((expediente) => expediente.id === expedienteSeleccionadoId) ?? null,
    [expedientes, expedienteSeleccionadoId]
  );

  useEffect(() => {
    localStorage.setItem(EXPEDIENTES_KEY, JSON.stringify(expedientes));
  }, [expedientes]);

  useEffect(() => {
    localStorage.setItem(AUDITORIA_KEY, JSON.stringify(auditoria));
  }, [auditoria]);

  useEffect(() => {
    registrarAuditoria("Inicio de sesion");
  }, []);

  function registrarAuditoria(accion, codigoExpediente = "") {
    const { fecha, hora } = fechaHoraActual();
    const nuevoRegistro = {
      id: crypto.randomUUID(),
      fecha,
      hora,
      usuario: usuarioActivo.usuario,
      accion,
      codigoExpediente,
    };

    setAuditoria((actual) => {
      const nuevosRegistros = [nuevoRegistro, ...actual];
      localStorage.setItem(AUDITORIA_KEY, JSON.stringify(nuevosRegistros));
      return nuevosRegistros;
    });
  }

  function agregarExpediente(expediente) {
    setExpedientes((actuales) => {
      const nuevosExpedientes = [expediente, ...actuales];
      localStorage.setItem(EXPEDIENTES_KEY, JSON.stringify(nuevosExpedientes));
      return nuevosExpedientes;
    });
    setExpedienteSeleccionadoId(expediente.id);
    registrarAuditoria("Registro de recepcion", expediente.codigoExpediente);
  }

  function actualizarExpediente(id, cambios, accionAuditoria, mensaje) {
    const expedienteActual = expedientes.find((expediente) => expediente.id === id);
    const codigoExpediente = expedienteActual?.codigoExpediente ?? "";

    setExpedientes((actuales) =>
      actuales.map((expediente) => {
        if (expediente.id !== id) return expediente;
        return { ...expediente, ...cambios };
      })
    );

    if (accionAuditoria) registrarAuditoria(accionAuditoria, codigoExpediente);
    if (mensaje) setMensajePanel(mensaje);
  }

  function seleccionarExpediente(expedienteId, vistaDestino = "detalle") {
    setExpedienteSeleccionadoId(expedienteId);
    setVistaActiva(vistaDestino);
    setMensajePanel("");
  }

  function cerrarSesion() {
    registrarAuditoria("Cierre de sesion");
    onCerrarSesion();
  }

  return (
    <main className="admin-shell">
      <header className="admin-header">
        <div>
          <p className="eyebrow">Panel Administrativo - Mesa de Partes</p>
          <h1>Sistema de Calificacion de Tesis e Informes Academicos</h1>
          <p className="header-copy">Modulo: Recepcion de Informes Academicos</p>
        </div>
        <div className="header-actions">
          <span className="session-badge">
            <span aria-hidden="true">OK</span>
            Usuario conectado: {usuarioActivo.usuario}
          </span>
          <button className="secondary-button" type="button" onClick={cerrarSesion}>
            <span aria-hidden="true">Salir</span>
            Cerrar sesion
          </button>
        </div>
      </header>

      <section className="panel-layout">
        <aside className="side-menu" aria-label="Funcionalidades de Mesa de Partes">
          <h2>Mesa de Partes</h2>
          <nav>
            {OPCIONES_MENU.map((opcion) => (
              <button
                key={opcion.id}
                className={vistaActiva === opcion.id ? "menu-button active" : "menu-button"}
                type="button"
                onClick={() => {
                  setVistaActiva(opcion.id);
                  setMensajePanel("");
                }}
              >
                {opcion.texto}
              </button>
            ))}
          </nav>
        </aside>

        <div className="panel-content">
          {mensajePanel && (
            <div className="message exito" role="status">
              {mensajePanel}
            </div>
          )}

          {vistaActiva === "registrar" && (
            <RecepcionInforme
              cantidadExpedientes={expedientes.length}
              usuarioResponsable={usuarioActivo}
              onRegistrar={agregarExpediente}
            />
          )}

          {vistaActiva === "validar" && (
            <ValidarDocumentacion
              expedientes={expedientes}
              expedienteSeleccionadoId={expedienteSeleccionadoId}
              onSeleccionarExpediente={setExpedienteSeleccionadoId}
              onActualizarExpediente={actualizarExpediente}
            />
          )}

          {vistaActiva === "bandeja" && (
            <BandejaTramites
              expedientes={expedientes}
              onVerDetalle={(id) => seleccionarExpediente(id, "detalle")}
              onValidar={(id) => seleccionarExpediente(id, "validar")}
              onDerivar={(id) => seleccionarExpediente(id, "derivar")}
              onNotificar={(id) => seleccionarExpediente(id, "notificar")}
            />
          )}

          {vistaActiva === "buscar" && (
            <BuscarExpediente expedientes={expedientes} onVerDetalle={seleccionarExpediente} />
          )}

          {vistaActiva === "detalle" && (
            <DetalleExpediente
              expedientes={expedientes}
              expediente={expedienteSeleccionado}
              expedienteSeleccionadoId={expedienteSeleccionadoId}
              onSeleccionarExpediente={setExpedienteSeleccionadoId}
            />
          )}

          {vistaActiva === "derivar" && (
            <DerivarExpediente
              expedientes={expedientes}
              expedienteSeleccionadoId={expedienteSeleccionadoId}
              modo="derivar"
              onSeleccionarExpediente={setExpedienteSeleccionadoId}
              onActualizarExpediente={actualizarExpediente}
            />
          )}

          {vistaActiva === "notificar" && (
            <DerivarExpediente
              expedientes={expedientes}
              expedienteSeleccionadoId={expedienteSeleccionadoId}
              modo="notificar"
              onSeleccionarExpediente={setExpedienteSeleccionadoId}
              onActualizarExpediente={actualizarExpediente}
            />
          )}

          {vistaActiva === "auditoria" && <Auditoria registros={auditoria} />}
        </div>
      </section>
    </main>
  );
}
