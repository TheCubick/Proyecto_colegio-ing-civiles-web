import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Revelar from "../Revelar/Revelar";
import "./EncabezadoSeccion.css";

/*
  ENCABEZADO DE SECCIÓN DE LA PORTADA (mismo patrón en todas: Ley de Jakob).
  Título grande + subtítulo + enlace «Ver más» a la derecha. `etiqueta` (rótulo rojo en mayúsculas
  sobre el título) es opcional y la portada ya NO la usa: repetía el título («Noticias» sobre
  «Últimas Noticias del Colegio»).
  Props: id (del <h2>, para aria-labelledby), etiqueta (opcional), titulo, subtitulo,
         enlace { to, texto } (opcional), claro (true sobre fondo oscuro).
*/
export default function EncabezadoSeccion({ id, etiqueta, titulo, subtitulo, enlace, claro = false }) {
  return (
    <Revelar as="header" className={`es-encabezado${claro ? " es-encabezado--claro" : ""}`}>
      <div className="es-textos">
        {etiqueta && <span className="es-etiqueta">{etiqueta}</span>}
        <h2 id={id}>{titulo}</h2>
        {subtitulo && <p>{subtitulo}</p>}
      </div>
      {enlace && (
        <Link to={enlace.to} className="es-enlace">
          {enlace.texto}
          <span className="es-enlace-flecha" aria-hidden="true">
            <ArrowRight size={18} />
          </span>
        </Link>
      )}
    </Revelar>
  );
}
