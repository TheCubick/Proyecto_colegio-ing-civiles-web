import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { desbloquearPorSeguridad } from "../../hooks/useBloquearScroll";

/*
  Al cambiar de página, sube al inicio de la nueva página.
  Antes cada página lo hacía por su cuenta con window.scrollTo(0, 0); ahora se hace aquí una sola vez.
  Solo reacciona al cambio de ruta (no al #afiliacion ni al #noticia-N), así abrir o cerrar un pop-up
  no mueve la página.
  También libera por seguridad el candado de useBloquearScroll: si un menú o modal se saltó su
  limpieza al navegar (bug de iOS Safari con scroll congelado), ninguna ruta nueva debe arrancar bloqueada.

  Caso aparte: un enlace a la MISMA página en la que ya se está (p. ej. «Directores Responsables de Obra» en el
  pie estando en /tramites/dro). El enrutador no cambia de ruta, así que antes el usuario se quedaba abajo y
  parecía que no pasaba nada. Se detecta el clic en el propio enlace (no la navegación, que también ocurre al
  cerrar un pop-up) y se sube al inicio. Los enlaces con ancla (#afiliacion, #noticia-N) y los que abren en
  otra pestaña o con Ctrl/Cmd/Mayús no cuentan.
*/
function esEnlaceALaMismaPagina(evento) {
  // Sin mirar defaultPrevented: <Link> de react-router lo marca al navegar por dentro de la app.
  if (evento.button !== 0) return false;
  if (evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return false;
  const enlace = evento.target instanceof Element ? evento.target.closest("a[href]") : null;
  if (!enlace || (enlace.target && enlace.target !== "_self") || enlace.hasAttribute("download")) return false;
  const destino = new URL(enlace.href, window.location.href);
  return (
    destino.origin === window.location.origin &&
    destino.pathname === window.location.pathname &&
    destino.search === window.location.search &&
    destino.hash === ""
  );
}

export default function ScrollArriba() {
  const { pathname } = useLocation();

  useEffect(() => {
    desbloquearPorSeguridad();
    // "instant": el CSS global pone "scroll-behavior: smooth" en <html>, y un cambio
    // de ruta debe arrancar arriba de inmediato, no deslizarse.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    const alPulsar = (evento) => {
      if (!esEnlaceALaMismaPagina(evento)) return;
      desbloquearPorSeguridad(); // por si el clic vino del menú móvil, que congela el scroll
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    };
    document.addEventListener("click", alPulsar);
    return () => document.removeEventListener("click", alPulsar);
  }, []);

  return null;
}
