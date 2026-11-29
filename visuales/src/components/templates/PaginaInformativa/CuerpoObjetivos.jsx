import { ScrollText } from "lucide-react";
import { separarInciso } from "../../ui/ArticuloEstatuto/incisos";
import BannerContacto from "../../ui/BannerContacto/BannerContacto";
import "./CuerpoObjetivos.css";

/*
  /conocenos/beneficio-social: los incisos de un artículo (Art. 9°: 9.1 … 9.8) en una cuadrícula
  editorial de 2 columnas (1 en celular), con su número y un ícono, y un banner de contacto al final.
  El texto de cada tarjeta es el del inciso tal cual (data/estatutos.js); `iconos` está en
  data/beneficioSocial.js. No lleva encabezado propio: el título de la página y su subtítulo ya
  dicen «Objetivos del Colegio ante la sociedad · Artículo 9°» (antes se repetía aquí).
*/
const MENSAJE_WHATSAPP = "Hola, quisiera información sobre las acciones del Colegio en beneficio de la sociedad.";

export default function CuerpoObjetivos({ articulo, iconos = {}, fuente }) {
  const incisos = articulo.lista.map(separarInciso);

  return (
    <>
      <ol className="ob-grid" role="list" aria-label={`${articulo.articulo}: ${articulo.titulo}`}>
        {incisos.map(({ marca, texto }) => {
          const Icono = iconos[marca] ?? ScrollText;
          return (
            <li className="ob-card" key={marca ?? texto}>
              <div className="ob-card-top">
                {marca && <span className="ob-num">{marca}</span>}
                <Icono className="ob-icono" size={24} strokeWidth={1.75} aria-hidden="true" />
              </div>
              <p>{texto}</p>
            </li>
          );
        })}
      </ol>

      {fuente && <p className="ob-fuente">Fuente: {fuente}</p>}

      <BannerContacto
        titulo="¿Quieres saber más sobre estas acciones del Colegio?"
        texto="Te atendemos en nuestras oficinas y por los canales oficiales."
        mensajeWhatsapp={MENSAJE_WHATSAPP}
      />
    </>
  );
}
