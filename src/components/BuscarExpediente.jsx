import { useMemo, useState } from "react";

function coincide(expediente, termino) {
  const texto = [
    expediente.codigoExpediente,
    expediente.nombreAlumno,
    expediente.codigoAlumno,
    expediente.tipoInforme,
    expediente.fechaRecepcion,
    expediente.estado,
  ]
    .join(" ")
    .toLowerCase();

  return texto.includes(termino.toLowerCase());
}

export default function BuscarExpediente({ expedientes, onVerDetalle }) {
  const [termino, setTermino] = useState("");
  const resultados = useMemo(
    () => expedientes.filter((expediente) => coincide(expediente, termino.trim())),
    [expedientes, termino]
  );

  return (
    <section className="module-section">
      <div className="section-title">
        <h2>Buscar expediente</h2>
        <p>Busque por numero, alumno, codigo, tipo, fecha o estado.</p>
      </div>

      <label className="search-box">
        Criterio de busqueda
        <input
          value={termino}
          onChange={(evento) => setTermino(evento.target.value)}
          placeholder="Ej. EXP-2026-0001, Tesis, RECIBIDO"
        />
      </label>

      <BandejaResultados expedientes={resultados} onVerDetalle={onVerDetalle} />
    </section>
  );
}

function BandejaResultados({ expedientes, onVerDetalle }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Expediente</th>
            <th>Alumno</th>
            <th>Codigo</th>
            <th>Tipo</th>
            <th>Fecha</th>
            <th>Estado</th>
            <th>Accion</th>
          </tr>
        </thead>
        <tbody>
          {expedientes.length === 0 ? (
            <tr>
              <td colSpan="7" className="empty-state">
                No se encontraron expedientes.
              </td>
            </tr>
          ) : (
            expedientes.map((expediente) => (
              <tr key={expediente.id}>
                <td>{expediente.codigoExpediente}</td>
                <td>{expediente.nombreAlumno}</td>
                <td>{expediente.codigoAlumno}</td>
                <td>{expediente.tipoInforme}</td>
                <td>{expediente.fechaRecepcion}</td>
                <td>
                  <span className="state-badge">{expediente.estado}</span>
                </td>
                <td>
                  <button type="button" className="link-button" onClick={() => onVerDetalle(expediente.id)}>
                    Ver detalle
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
