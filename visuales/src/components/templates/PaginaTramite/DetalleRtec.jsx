import { useRef, useState } from "react";
import { ClipboardList, Download, Info, MapPinned, Percent } from "lucide-react";
import { contacto } from "../../../data/contacto";

/*
  CARTA DE REPRESENTANTE TÉCNICO (RTEC), solo en /tramites/rt: una tarjeta con 3 pestañas
  (mismo patrón visual y de teclado que «Requisitos»):
  1) Requisitos y formatos: checklist oficial de 13 puntos + formatos en blanco (PDF).
  2) Aranceles: pago mínimo y tasas del Art. 16°.
  3) Viáticos: días y costo diario por región de Chiapas.
  Los datos están en src/data/requisitos.js y llegan por `datos.rtec` de src/data/tramites.js.
  Texto oficial del Colegio, sin editar. La web solo informa: el trámite y los pagos son 100 % presenciales.
*/
function PanelRequisitos({ rtec }) {
  const { checklist, notaCuotas, formatos } = rtec;

  return (
    <>
      <ol className="rtec-lista">
        {checklist.map(({ texto, detalle, soloAjena, formato }, i) => (
          <li key={texto}>
            <span className="tr-req-num">{i + 1}</span>
            <div className="rtec-lista-cuerpo">
              <p>
                {texto}
                {soloAjena && <span className="rtec-etiqueta">Solo carta ajena</span>}
              </p>
              {detalle && (
                <ul className="rtec-sublista">
                  {detalle.map((documento) => (
                    <li key={documento}>{documento}</li>
                  ))}
                </ul>
              )}
              {formato && (
                <a href={formato} download className="rtec-formato">
                  <Download size={16} aria-hidden="true" />
                  Formato en blanco (PDF)
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      <div className="tr-nota">
        <Info size={20} aria-hidden="true" />
        <p>{notaCuotas}</p>
      </div>

      <h3 className="rtec-subtitulo">Formatos en blanco (PDF)</h3>
      <p className="rtec-presencial">
        Descarga e imprime el formato, llénalo y entrégalo en las oficinas del Colegio: {contacto.direccion.completa} El trámite es
        100 % presencial.
      </p>
      <ul className="rtec-formatos">
        {formatos.map(({ titulo, ruta }) => (
          <li key={ruta}>
            <a href={ruta} download>
              <Download size={18} aria-hidden="true" />
              <span>{titulo}</span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}

function PanelAranceles({ aranceles }) {
  return (
    <>
      <p className="rtec-intro">{aranceles.criterio}</p>

      <p className="rtec-cuota">
        <span>Pago mínimo al suscribir el contrato</span>
        <strong>{aranceles.cuotaBase}</strong>
        <small>más el porcentaje que corresponda según el monto contratado</small>
      </p>

      <div className="rtec-tabla-caja">
        <table className="rtec-tabla">
          <caption className="sr-only">Tasa de aplicación según el monto contratado</caption>
          <thead>
            <tr>
              <th scope="col">Monto contratado desde</th>
              <th scope="col">Hasta</th>
              <th scope="col">Tasa de aplicación</th>
            </tr>
          </thead>
          <tbody>
            {aranceles.tasas.map(({ desde, hasta, tasa }) => (
              <tr key={desde}>
                <td>{desde}</td>
                <td>{hasta}</td>
                <th scope="row">{tasa}</th>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="rtec-nota-texto">{aranceles.nota}</p>
    </>
  );
}

function PanelViaticos({ viaticos }) {
  return (
    <>
      <p className="rtec-intro">{viaticos.intro}</p>

      <div className="rtec-tabla-caja">
        <table className="rtec-tabla rtec-tabla--regiones">
          <caption className="sr-only">Días de supervisión y costo diario de viáticos por región</caption>
          <thead>
            <tr>
              <th scope="col">Región</th>
              <th scope="col">Zona</th>
              <th scope="col">Días</th>
              <th scope="col">Costo por día</th>
            </tr>
          </thead>
          <tbody>
            {viaticos.regiones.map(({ region, nombre, dias, costo }) => (
              <tr key={region}>
                <th scope="row">{region}</th>
                <td>{nombre}</td>
                <td>{dias}</td>
                <td>{costo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

export default function DetalleRtec({ rtec }) {
  const { checklist, formatos, aranceles, viaticos } = rtec;
  const pestanas = [
    { id: "requisitos", titulo: "Requisitos y formatos", detalle: `${checklist.length} puntos · ${formatos.length} PDF`, icono: ClipboardList },
    { id: "aranceles", titulo: "Aranceles", detalle: `Pago mínimo y tasas (${aranceles.articulo})`, icono: Percent },
    { id: "viaticos", titulo: "Viáticos", detalle: `Regiones ${viaticos.regiones[0].region} a ${viaticos.regiones.at(-1).region}`, icono: MapPinned },
  ];
  const [activa, setActiva] = useState(pestanas[0].id);
  const botones = useRef([]);

  // Flechas izquierda/derecha para cambiar de pestaña (patrón WAI-ARIA, igual que «Requisitos»)
  const alTeclear = (event, indice) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    const siguiente = (indice + (event.key === "ArrowRight" ? 1 : -1) + pestanas.length) % pestanas.length;
    setActiva(pestanas[siguiente].id);
    botones.current[siguiente]?.focus();
  };

  return (
    <section className="rtec-seccion" aria-labelledby="rtec-titulo">
      <div className="tr-container">
        <h2 id="rtec-titulo">Carta de Representante Técnico: requisitos, costos y formatos</h2>

        <div className="tr-req-tarjeta">
          <div className="tr-req-tabs rtec-tabs" role="tablist" aria-label="Carta de Representante Técnico">
            {pestanas.map(({ id, titulo, detalle, icono: Icono }, i) => (
              <button
                key={id}
                ref={(el) => {
                  botones.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`rtec-tab-${id}`}
                aria-selected={activa === id}
                aria-controls={`rtec-panel-${id}`}
                tabIndex={activa === id ? 0 : -1}
                className={`tr-req-tab${activa === id ? " is-activa" : ""}`}
                onClick={() => setActiva(id)}
                onKeyDown={(event) => alTeclear(event, i)}
              >
                <span className="tr-req-tab-icono" aria-hidden="true">
                  <Icono size={20} />
                </span>
                <span className="tr-req-tab-texto">
                  <strong>{titulo}</strong>
                  <small>{detalle}</small>
                </span>
              </button>
            ))}
          </div>

          <div
            className="tr-req-panel"
            key={activa}
            role="tabpanel"
            id={`rtec-panel-${activa}`}
            aria-labelledby={`rtec-tab-${activa}`}
            tabIndex={0}
          >
            {activa === "requisitos" && <PanelRequisitos rtec={rtec} />}
            {activa === "aranceles" && <PanelAranceles aranceles={aranceles} />}
            {activa === "viaticos" && <PanelViaticos viaticos={viaticos} />}
          </div>
        </div>
      </div>
    </section>
  );
}
