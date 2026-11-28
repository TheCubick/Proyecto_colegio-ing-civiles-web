import { useState } from "react";
import ModalContacto from "../../ui/ModalContacto/ModalContacto";
import Migas from "../../ui/Migas/Migas";
import VideoFondo from "../../ui/VideoFondo/VideoFondo";
import TramiteDetalle from "../../sections/TramiteDetalle/TramiteDetalle";
import RequisitosTramite from "./RequisitosTramite";
import DetalleRtec from "./DetalleRtec";
import useRevelarAlBajar from "../../../hooks/useRevelarAlBajar";
import "./PaginaTramite.css";

/*
  PLANTILLA DE LAS PÁGINAS DE TRÁMITES (DRO, RT y Dictaminador de Riesgos).
  Los textos de cada trámite están en src/data/tramites.js.
  Uso (en App.jsx): <PaginaTramite datos={tramites.dro} />

  Si el trámite tiene `video`, el encabezado es oscuro con video a pantalla completa
  (clase tr-hero--video); si no, el encabezado es claro.
*/
export default function PaginaTramite({ datos }) {
  useRevelarAlBajar();
  const { sigla, titulo, intro, icono: Icono, video, queEs, info, estatuto } = datos;
  const [contactoAbierto, setContactoAbierto] = useState(false);

  // Las animaciones de entrada solo se usan en el encabezado con video.
  const anim = video ? " tr-hero-anim" : "";

  return (
    <main className="tr-page">
      <section className={`tr-hero${video ? " tr-hero--video" : " decor-plano"}`}>
        {video && (
          <>
            <VideoFondo src={video} className="tr-hero-video" etiqueta={`video de fondo de ${sigla}`} />
            <div className="tr-hero-overlay" aria-hidden="true" />
          </>
        )}
        <div className="tr-container">
          <Migas className={`tr-breadcrumb${anim}`} />
          <span className={`tr-badge${anim}`}>
            <Icono size={16} aria-hidden="true" />
            Trámites
          </span>
          <h1 className={anim.trim() || undefined}>{titulo}</h1>
          {video && <span className="tr-hero-divider tr-hero-anim" aria-hidden="true" />}
          <p className={`tr-intro${anim}`}>{intro}</p>
        </div>
      </section>

      {/* Introducción sin foto: bloque editorial con el ícono del trámite como acento (el Colegio pidió no usar fotos ilustrativas) */}
      <section className="tr-content fondo-cuadricula">
        <div className="tr-container">
          <article className="tr-intro-card">
            <span className="tr-intro-icono" aria-hidden="true">
              <Icono size={30} />
            </span>
            <div className="tr-text">
              <h2>{queEs.titulo}</h2>
              <p>{queEs.texto}</p>
            </div>
            <Icono className="tr-intro-marca" size={280} strokeWidth={1.25} aria-hidden="true" />
          </article>
        </div>
      </section>

      <TramiteDetalle info={info} sigla={sigla} onContactar={() => setContactoAbierto(true)} />

      <RequisitosTramite estatuto={estatuto} />

      {datos.rtec && <DetalleRtec rtec={datos.rtec} />}

      <ModalContacto isOpen={contactoAbierto} onClose={() => setContactoAbierto(false)} />
    </main>
  );
}
