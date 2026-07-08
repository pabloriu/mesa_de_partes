import { useMemo, useState } from "react";

function obtenerFechaHora() {
  const ahora = new Date();
  return {
    fecha: new Intl.DateTimeFormat("es-PE", { dateStyle: "short" }).format(ahora),
    hora: new Intl.DateTimeFormat("es-PE", { timeStyle: "short" }).format(ahora),
  };
}

export default function DerivarExpediente({
  expedientes,
  expedienteSeleccionadoId,
  modo,
  onSeleccionarExpediente,
  onActualizarExpediente,
}) {
  const [comision, setComision] = useState("");

  const expediente = useMemo(
    () => expedientes.find((item) => item.id === expedienteSeleccionadoId) ?? null,
    [expedientes, expedienteSeleccionadoId]
  );

  const esNotificacion = modo === "notificar";
  const titulo = esNotificacion ? "Notificar comision" : "Derivar expediente";

  function ejecutarAccion() {
    if (!expediente) return;

    if (esNotificacion) {
      if (expediente.estado !== "DERIVADO") return;
      onActualizarExpediente(
        expediente.id,
        { estado: "EN REVISION POR COMISION", notificadoComision: true },
        "Comision notificada",
        "Comision notificada correctamente"
      );
      return;
    }

    if (expediente.estado !== "DOCUMENTACION VALIDADA" || !comision.trim()) return;

    const fechaHora = obtenerFechaHora();
    onActualizarExpediente(
      expediente.id,
      {
        estado: "DERIVADO",
        comisionAsignada: comision.trim(),
        fechaDerivacion: fechaHora.fecha,
        horaDerivacion: fechaHora.hora,
      },
      "Expediente derivado",
      "Expediente derivado correctamente"
    );
  }

  return (
    <section className="module-section">
      <div className="section-title">
        <h2>{titulo}</h2>
        <p>
          {esNotificacion
            ? "Notificacion simulada a la comision asignada."
            : "Solo se puede derivar un expediente con documentacion validada."}
        </p>
      </div>

      <label className="compact-select">
        Expediente
        <select
          value={expedienteSeleccionadoId}
          onChange={(evento) => onSeleccionarExpediente(evento.target.value)}
        >
          <option value="">Seleccione un expediente</option>
          {expedientes.map((item) => (
            <option key={item.id} value={item.id}>
              {item.codigoExpediente} - {item.nombreAlumno}
            </option>
          ))}
        </select>
      </label>

      {!expediente ? (
        <p className="empty-panel">Seleccione un expediente para continuar.</p>
      ) : (
        <div className="validation-panel">
          <div className="selected-record">
            <strong>{expediente.codigoExpediente}</strong>
            <span>{expediente.nombreAlumno}</span>
            <span className="state-badge">{expediente.estado}</span>
          </div>

          {!esNotificacion && (
            <label>
              Comision o jurado evaluador
              <input
                value={comision}
                onChange={(evento) => setComision(evento.target.value)}
                placeholder="Ej. Comision de Grados y Titulos"
              />
            </label>
          )}

          {esNotificacion && expediente.estado !== "DERIVADO" && (
            <div className="message error">Solo se puede notificar un expediente derivado.</div>
          )}

          {!esNotificacion && expediente.estado !== "DOCUMENTACION VALIDADA" && (
            <div className="message error">
              Solo se puede derivar un expediente con estado DOCUMENTACION VALIDADA.
            </div>
          )}

          <button className="primary-button" type="button" onClick={ejecutarAccion}>
            {esNotificacion ? "Notificar comision" : "Derivar expediente"}
          </button>
        </div>
      )}
    </section>
  );
}
