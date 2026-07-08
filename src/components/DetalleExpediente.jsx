export default function DetalleExpediente({
  expedientes,
  expediente,
  expedienteSeleccionadoId,
  onSeleccionarExpediente,
}) {
  return (
    <section className="module-section">
      <div className="section-title">
        <h2>Consultar informacion del expediente</h2>
        <p>Detalle completo del tramite registrado por Mesa de Partes.</p>
      </div>

      <label className="compact-select">
        Seleccionar expediente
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
        <p className="empty-panel">Seleccione un expediente para ver su informacion.</p>
      ) : (
        <dl className="detail-grid">
          <div>
            <dt>Numero de expediente</dt>
            <dd>{expediente.codigoExpediente}</dd>
          </div>
          <div>
            <dt>Alumno</dt>
            <dd>{expediente.nombreAlumno}</dd>
          </div>
          <div>
            <dt>Codigo del alumno</dt>
            <dd>{expediente.codigoAlumno}</dd>
          </div>
          <div>
            <dt>Tipo de informe</dt>
            <dd>{expediente.tipoInforme}</dd>
          </div>
          <div className="wide-detail">
            <dt>Titulo o asunto</dt>
            <dd>{expediente.tituloAsunto}</dd>
          </div>
          <div>
            <dt>Asesor</dt>
            <dd>{expediente.asesor || "No registrado"}</dd>
          </div>
          <div>
            <dt>Archivo adjunto</dt>
            <dd>{expediente.archivoAdjunto}</dd>
          </div>
          <div>
            <dt>Fecha y hora de recepcion</dt>
            <dd>
              {expediente.fechaRecepcion} {expediente.horaRecepcion}
            </dd>
          </div>
          <div>
            <dt>Usuario responsable</dt>
            <dd>{expediente.usuarioResponsable}</dd>
          </div>
          <div className="wide-detail">
            <dt>Observaciones</dt>
            <dd>{expediente.observaciones || "Sin observaciones"}</dd>
          </div>
          <div>
            <dt>Estado actual</dt>
            <dd>
              <span className="state-badge">{expediente.estado}</span>
            </dd>
          </div>
        </dl>
      )}
    </section>
  );
}
