import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { comisiones } from "../../../data/comisiones";
import Migas from "../../../components/ui/Migas/Migas";
import IndicadorCarrusel from "../../../components/ui/IndicadorCarrusel/IndicadorCarrusel";
import useIndicadorCarrusel from "../../../hooks/useIndicadorCarrusel";
import useRevelarAlBajar from "../../../hooks/useRevelarAlBajar";
import "./Comisiones.css";

// PÁGINA «COMISIONES». Las comisiones están en src/data/comisiones.js.
export default function Comisiones() {
  useRevelarAlBajar();
  const { ref, activo, ir } = useIndicadorCarrusel(comisiones.length);

  return (
    <main className="com-page">
      <section className="com-hero decor-plano decor-plano--edificio">
        <div className="com-container">
          <Migas className="com-breadcrumb com-animate" />
          <h1 className="com-animate">Comisiones</h1>
          <p className="com-intro com-animate">
            Contamos con diversas comisiones y especialidades que nos permiten ofrecer servicios
            técnicos especializados ante municipios, dependencias de gobierno y el sector privado.
          </p>
        </div>
      </section>

      <section className="com-section fondo-trazos">
        <div className="com-container">
          <div className="com-grid grilla-movil-carrusel" ref={ref}>
            {comisiones.map(({ icono: Icono, titulo, texto, enlace }) => (
              <article className={`com-card${enlace ? " com-card--enlace" : ""}`} key={titulo}>
                <span className="com-card-icon">
                  <Icono size={26} aria-hidden="true" />
                </span>
                <h2>{titulo}</h2>
                <p>{texto}</p>
                {enlace && (
                  <Link to={enlace.to} className="com-card-link">
                    {enlace.label}
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                )}
              </article>
            ))}
          </div>
          <IndicadorCarrusel total={comisiones.length} activo={activo} onIr={ir} />
        </div>
      </section>
    </main>
  );
}
