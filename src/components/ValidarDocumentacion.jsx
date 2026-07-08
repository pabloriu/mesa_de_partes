import { useMemo, useState } from "react";

const REQUISITOS = [
  "Informe presentado",
  "Solicitud presentada",
  "Copia de DNI o documento del alumno",
  "Constancia o documento requerido",
  "Archivo digital adjunto",
];

export default function ValidarDocumentacion({
  expedientes,
  expedienteSeleccionadoId,
  onSeleccionarExpediente,
  onActualizarExpediente,
}) {
  const [requisitos, setRequisitos] = useState({});
  const [observaciones, setObservaciones] = useState("");

  const expediente = useMemo(
    () => expedientes.find((item) => item.id === expedienteSeleccionadoId) ?? null,
    [expedientes, expedienteSeleccionadoId]
  );

  function alternarRequisito(nombre) {
    setRequisitos((actual) => ({ ...actual, [nombre]: !actual[nombre] }));
  }

  function validar() {
    if (!expediente) return;

    const completo = REQUISITOS.every((requisito) => requisitos[requisito]);
    const nuevoEstado = completo ? "DOCUMENTACION VALIDADA" : "OBSERVADO";
    const accion = completo ? "Validacion de documentacion" : "Expediente observado";

    onActualizarExpediente(
      expediente.id,
      {
        estado: nuevoEstado,
        requisitosDocumentarios: requisitos,
        observacionesValidacion: observaciones.trim(),
      },
      accion,
      completo
        ? "Documentacion validada correctamente"
        : "Expediente observado por documentacion incompleta"
    );
  }

  return (
    <section className="module-section">
      <div className="section-title">
        <h2>Validar documentacion</h2>
        <p>Revise los requisitos antes de derivar un expediente.</p>
      </div>

      <label className="compact-select">
        Expediente
        <select
          value={expedienteSeleccionadoId}
          onChange={(evento) => {
            onSeleccionarExpediente(evento.target.value);
            setRequisitos({});
            setObservaciones("");
          }}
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
        <p className="empty-panel">Seleccione un expediente para validar su documentacion.</p>
      ) : (
        <div className="validation-panel">
          <div className="selected-record">
            <strong>{expediente.codigoExpediente}</strong>
            <span>{expediente.nombreAlumno}</span>
            <span className="state-badge">{expediente.estado}</span>
          </div>

          <div className="check-list">
            {REQUISITOS.map((requisito) => (
              <label key={requisito} className="check-item">
                <input
                  type="checkbox"
                  checked={Boolean(requisitos[requisito])}
                  onChange={() => alternarRequisito(requisito)}
                />
                {requisito}
              </label>
            ))}
          </div>

          <label>
            Observaciones de validacion
            <textarea
              value={observaciones}
              onChange={(evento) => setObservaciones(evento.target.value)}
              rows="4"
              placeholder="Registre observaciones si falta documentacion"
            />
          </label>

          <button className="primary-button" type="button" onClick={validar}>
            Guardar validacion
          </button>
        </div>
      )}
    </section>
  );
}
