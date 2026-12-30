import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Réplica da seção "Escolha seu esporte" da loja Ultragrip: um esporte aberto por vez, com vídeo.
// Roda sozinha em looping, como um vídeo, sem interação (mesmo padrão das demos do ANIMAE).
const ESPORTES = ["goleiros", "crossfit", "pole"].map((id) => ({
  id, nome: id[0].toUpperCase() + id.slice(1),
  capa: `/assets/cases/ultragrip-capa-${id}.webp`, video: `/assets/cases/video/ultragrip-${id}.mp4`,
}));
const PASSO = 3000;

export default function EsportesDemo({ alt }) {
  const raiz = useRef(null);
  const [visivel, setVisivel] = useState(false);
  const [aberto, setAberto] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.25 });
    io.observe(raiz.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visivel) return undefined;
    const t = setInterval(() => setAberto((a) => (a + 1) % ESPORTES.length), PASSO);
    return () => clearInterval(t);
  }, [visivel]);
  useEffect(() => {
    raiz.current.querySelectorAll("video").forEach((v, i) => {
      if (visivel && i === aberto) { v.currentTime = 0; v.play().catch(() => {}); } else v.pause();
    });
  }, [visivel, aberto]);

  return <div ref={raiz} className="esportes" role="img" aria-label={alt}>
    <div className="esportes-topo" aria-hidden="true">
      <strong>Escolha seu esporte</strong>
      <span className="esportes-setas">
        <span><ChevronLeft size={16} /></span>
        <span><ChevronRight size={16} /></span>
      </span>
    </div>
    <div className="esportes-trilho" aria-hidden="true">
      {ESPORTES.map((e, i) => <div key={e.id} className={`esporte${i === aberto ? " is-aberto" : ""}`}>
        <img src={e.capa} alt="" width="640" height="360" decoding="async" />
        <video src={e.video} poster={e.capa} muted loop playsInline preload="metadata" tabIndex={-1} />
        <span className="esporte-nome">{e.nome}</span>
      </div>)}
    </div>
  </div>;
}
