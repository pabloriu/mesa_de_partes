import { useMemo, useRef, useState } from "react";

const ESTADO_INICIAL = "RECIBIDO";
const TIPOS_PERMITIDOS = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];
const EXTENSIONES_PERMITIDAS = [".pdf", ".doc", ".docx"];

const valoresIniciales = {
  nombreAlumno: "",
  codigoAlumno: "",
  tipoInforme: "",
  tituloAsunto: "",
  asesor: "",
  archivo: null,
  observaciones: "",
};

function generarCodigoExpediente(cantidadExpedientes) {
  const anio = new Date().getFullYear();
  const numero = String(cantidadExpedientes + 1).padStart(4, "0");
  return `EXP-${anio}-${numero}`;
}

function formatearFechaRecepcion(fecha) {
  return new Intl.DateTimeFormat("es-PE", {
    dateStyle: "short",
  }).format(fecha);
}

function formatearHoraRecepcion(fecha) {
  return new Intl.DateTimeFormat("es-PE", {
    timeStyle: "short",
  }).format(fecha);
}

export default function RecepcionInforme({ cantidadExpedientes, usuarioResponsable, onRegistrar }) {
  const [formulario, setFormulario] = useState(valoresIniciales);
  const [mensaje, setMensaje] = useState("");
  const [tipoMensaje, setTipoMensaje] = useState("");
  const archivoRef = useRef(null);

  const camposFaltantes = useMemo(() => {
    const faltantes = [];

    if (!formulario.nombreAlumno.trim()) faltantes.push("Nombre del alumno");
    if (!formulario.codigoAlumno.trim()) faltantes.push("Codigo del alumno");
    if (!formulario.tipoInforme) faltantes.push("Tipo de informe");
    if (!formulario.tituloAsunto.trim()) faltantes.push("Titulo o asunto");
    if (!formulario.archivo) faltantes.push("Archivo digital del informe");

    return faltantes;
  }, [formulario]);

  function actualizarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario((actual) => ({
      ...actual,
      [name]: value,
    }));
  }

  function actualizarArchivo(evento) {
    const archivo = evento.target.files?.[0] ?? null;

    if (!archivo) {
      setFormulario((actual) => ({ ...actual, archivo: null }));
      return;
    }

    const nombreArchivo = archivo.name.toLowerCase();
    const tieneExtensionPermitida = EXTENSIONES_PERMITIDAS.some((extension) =>
      nombreArchivo.endsWith(extension)
    );
    const tieneTipoPermitido = !archivo.type || TIPOS_PERMITIDOS.includes(archivo.type);

    if (!tieneExtensionPermitida || !tieneTipoPermitido) {
      setTipoMensaje("error");
      setMensaje("El archivo debe estar en formato PDF, DOC o DOCX.");
      evento.target.value = "";
      setFormulario((actual) => ({ ...actual, archivo: null }));
      return;
    }

    setMensaje("");
    setTipoMensaje("");
    setFormulario((actual) => ({
      ...actual,
      archivo,
    }));
  }

  function guardarRecepcion(evento) {
    evento.preventDefault();

    if (camposFaltantes.length > 0) {
      setTipoMensaje("error");
      setMensaje(`Falta completar: ${camposFaltantes.join(", ")}.`);
      return;
    }

    const fechaRecepcion = new Date();
    const nuevoExpediente = {
      id: crypto.randomUUID(),
      codigoExpediente: generarCodigoExpediente(cantidadExpedientes),
      nombreAlumno: formulario.nombreAlumno.trim(),
      codigoAlumno: formulario.codigoAlumno.trim(),
      tipoInforme: formulario.tipoInforme,
      tituloAsunto: formulario.tituloAsunto.trim(),
      asesor: formulario.asesor.trim(),
      archivoAdjunto: formulario.archivo.name,
      observaciones: formulario.observaciones.trim(),
      fechaRecepcion: formatearFechaRecepcion(fechaRecepcion),
      horaRecepcion: formatearHoraRecepcion(fechaRecepcion),
      usuarioResponsable: usuarioResponsable.nombre,
      usuarioResponsableRol: usuarioResponsable.rol,
      estado: ESTADO_INICIAL,
    };

    // Estructura preparada para una futura integracion con backend:
    // const datos = new FormData();
    // datos.append("archivo", formulario.archivo);
    // datos.append("expediente", JSON.stringify(nuevoExpediente));

    onRegistrar(nuevoExpediente);
    setFormulario(valoresIniciales);
    if (archivoRef.current) archivoRef.current.value = "";
    setTipoMensaje("exito");
    setMensaje("Recepcion registrada correctamente");
  }

  return (
    <section className="module-section" aria-labelledby="titulo-recepcion">
      <div className="module-heading">
        <div>
          <p className="eyebrow">CU-04</p>
          <h2 id="titulo-recepcion">Registrar Recepcion Fisica del Informe Academico</h2>
          <p>
            Registro del documento entregado fisicamente por el alumno y cargado digitalmente por
            Mesa de Partes.
          </p>
        </div>
        <div className="next-code">
          <span aria-hidden="true">EXP</span>
          Proximo expediente: {generarCodigoExpediente(cantidadExpedientes)}
        </div>
      </div>

      <div className="work-grid">
        <form className="reception-form" onSubmit={guardarRecepcion} noValidate>
          <div className="section-title">
            <h3>Formulario de recepcion</h3>
            <p>Los campos marcados con asterisco son obligatorios.</p>
          </div>

          {mensaje && (
            <div className={`message ${tipoMensaje}`} role="alert">
              {mensaje}
            </div>
          )}

          <div className="field-grid">
            <label>
              Nombre del alumno <span>*</span>
              <input
                name="nombreAlumno"
                value={formulario.nombreAlumno}
                onChange={actualizarCampo}
                placeholder="Ingrese nombres y apellidos"
              />
            </label>

            <label>
              Codigo del alumno <span>*</span>
              <input
                name="codigoAlumno"
                value={formulario.codigoAlumno}
                onChange={actualizarCampo}
                placeholder="Ej. 202612345"
              />
            </label>

            <label>
              Tipo de informe <span>*</span>
              <select name="tipoInforme" value={formulario.tipoInforme} onChange={actualizarCampo}>
                <option value="">Seleccione una opcion</option>
                <option value="Tesis">Tesis</option>
                <option value="Practicas">Practicas</option>
              </select>
            </label>

            <label>
              Nombre del asesor
              <input
                name="asesor"
                value={formulario.asesor}
                onChange={actualizarCampo}
                placeholder="Si corresponde"
              />
            </label>
          </div>

          <label>
            Titulo o asunto del informe <span>*</span>
            <input
              name="tituloAsunto"
              value={formulario.tituloAsunto}
              onChange={actualizarCampo}
              placeholder="Ingrese el titulo o asunto"
            />
          </label>

          <label>
            Archivo digital del informe <span>*</span>
            <div className="file-input">
              <span aria-hidden="true">Archivo</span>
              <input
                ref={archivoRef}
                name="archivo"
                type="file"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                onChange={actualizarArchivo}
              />
            </div>
            <small>{formulario.archivo ? formulario.archivo.name : "Formatos permitidos: PDF, DOC, DOCX"}</small>
          </label>

          <label>
            Observaciones
            <textarea
              name="observaciones"
              value={formulario.observaciones}
              onChange={actualizarCampo}
              placeholder="Ingrese observaciones si corresponde"
              rows="4"
            />
          </label>

          <button className="primary-button" type="submit">
            <span aria-hidden="true">+</span>
            Guardar recepcion
          </button>
        </form>

        <aside className="process-panel" aria-label="Datos generados por el sistema">
          <h3>Datos generados</h3>
          <dl>
            <div>
              <dt>Usuario responsable</dt>
              <dd>{usuarioResponsable.nombre}</dd>
            </div>
            <div>
              <dt>Codigo de expediente</dt>
              <dd>{generarCodigoExpediente(cantidadExpedientes)}</dd>
            </div>
            <div>
              <dt>Fecha y hora de recepcion</dt>
              <dd>Se registra automaticamente al guardar</dd>
            </div>
            <div>
              <dt>Estado inicial</dt>
              <dd>{ESTADO_INICIAL}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </section>
  );
}
