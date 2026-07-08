export default function Auditoria({ registros }) {
  return (
    <section className="module-section">
      <div className="section-title">
        <h2>Auditoria</h2>
        <p>Registro local de acciones importantes realizadas en el panel.</p>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Usuario</th>
              <th>Accion realizada</th>
              <th>Expediente</th>
            </tr>
          </thead>
          <tbody>
            {registros.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-state">
                  Aun no hay registros de auditoria.
                </td>
              </tr>
            ) : (
              registros.map((registro) => (
                <tr key={registro.id}>
                  <td>{registro.fecha}</td>
                  <td>{registro.hora}</td>
                  <td>{registro.usuario}</td>
                  <td>{registro.accion}</td>
                  <td>{registro.codigoExpediente || "No aplica"}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
