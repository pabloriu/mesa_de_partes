const ACCIONES_ESTADO = {
  RECIBIDO: ["validar"],
  OBSERVADO: ["validar"],
  "DOCUMENTACION VALIDADA": ["derivar"],
  DERIVADO: ["notificar"],
};

export default function BandejaTramites({
  expedientes,
  onVerDetalle,
  onValidar,
  onDerivar,
  onNotificar,
}) {
  return (
    <section className="module-section">
      <div className="section-title">
        <h2>Bandeja de tramites pendientes</h2>
        <p>Expedientes registrados por Mesa de Partes y su estado actual.</p>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Numero de expediente</th>
              <th>Nombre del alumno</th>
              <th>Codigo del alumno</th>
              <th>Tipo de informe</th>
              <th>Titulo o asunto</th>
              <th>Fecha de recepcion</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {expedientes.length === 0 ? (
              <tr>
                <td colSpan="8" className="empty-state">
                  Aun no hay tramites registrados.
                </td>
              </tr>
            ) : (
              expedientes.map((expediente) => {
                const acciones = ACCIONES_ESTADO[expediente.estado] ?? [];

                return (
                  <tr key={expediente.id}>
                    <td>{expediente.codigoExpediente}</td>
                    <td>{expediente.nombreAlumno}</td>
                    <td>{expediente.codigoAlumno}</td>
                    <td>{expediente.tipoInforme}</td>
                    <td>{expediente.tituloAsunto}</td>
                    <td>
                      {expediente.fechaRecepcion}
                      <br />
                      <span className="muted-text">{expediente.horaRecepcion}</span>
                    </td>
                    <td>
                      <span className="state-badge">{expediente.estado}</span>
                    </td>
                    <td>
                      <div className="table-actions">
                        <button type="button" onClick={() => onVerDetalle(expediente.id)}>
                          Ver detalle
                        </button>
                        {acciones.includes("validar") && (
                          <button type="button" onClick={() => onValidar(expediente.id)}>
                            Validar
                          </button>
                        )}
                        {acciones.includes("derivar") && (
                          <button type="button" onClick={() => onDerivar(expediente.id)}>
                            Derivar
                          </button>
                        )}
                        {acciones.includes("notificar") && (
                          <button type="button" onClick={() => onNotificar(expediente.id)}>
                            Notificar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
