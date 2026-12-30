import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Réplica da seção "Eles provaram e aprovaram" da loja Ultragrip: vídeos sem som com o produto da cena embaixo.
// Roda sozinha em looping, como um vídeo, sem interação (mesmo padrão das demos do ANIMAE).
// A cada volta: a fila anda, o cartão do primeiro produto sobe com "Comprar agora", o botão é tocado e o cartão desce.
// Preços da loja em 30/12/2026.
const ATLETAS = [
  { id: "luvas", rotulo: "Para luvas", mini: "luvas", nome: "Ultragrip para luvas 120 ml", antes: "99,90", preco: "84,90" },
  { id: "raquete", rotulo: "Gel aderente", mini: "gel", nome: "Ultragrip gel aderente 100 g, raquetes", antes: "79,90", preco: "67,90" },
  { id: "pro", rotulo: "Luvas PRO", mini: "pro", nome: "Ultragrip luvas PRO 100 ml", antes: "119,90", preco: "101,90" },
  { id: "gel", rotulo: "Gel aderente", mini: "gel", nome: "Ultragrip gel aderente 100 g, cross", antes: "79,90", preco: "67,90" },
  { id: "furo", rotulo: "Furo zero", mini: "furo", nome: "Ultragrip furo zero", antes: "59,90", preco: "50,90" },
];
const N = ATLETAS.length;
const SOBE = 900, TOCA = 2500, DESCE = 3100, ANDA = 3700;

export default function AtletasDemo({ alt }) {
  const raiz = useRef(null);
  const [visivel, setVisivel] = useState(false);
  const [fase, setFase] = useState(0); // 0 fechado, 1 cartão aberto, 2 toque no botão
  // `i` vai de 0 a N; em N os cartões repetidos estão na tela e a volta para 0 acontece sem animação.
  const [{ i, animar }, setPasso] = useState({ i: 0, animar: true });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.25 });
    io.observe(raiz.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!visivel) return undefined;
    let ids = [];
    const volta = () => {
      ids = [
        setTimeout(() => setFase(1), SOBE), setTimeout(() => setFase(2), TOCA), setTimeout(() => setFase(0), DESCE),
        setTimeout(() => { setPasso((s) => ({ i: s.i >= N ? 1 : s.i + 1, animar: true })); volta(); }, ANDA),
      ];
    };
    volta();
    return () => { ids.forEach(clearTimeout); setFase(0); };
  }, [visivel]);
  useEffect(() => {
    raiz.current.querySelectorAll("video").forEach((v) => { if (visivel) v.play().catch(() => {}); else v.pause(); });
  }, [visivel]);

  return <div ref={raiz} className="atletas" role="img" aria-label={alt}>
    <div className="esportes-topo" aria-hidden="true">
      <strong>Eles provaram e aprovaram</strong>
      <span className="esportes-setas">
        <span><ChevronLeft size={16} /></span>
        <span><ChevronRight size={16} /></span>
      </span>
    </div>
    <div className="atletas-janela" aria-hidden="true">
      <ul className={`atletas-trilho${animar ? "" : " sem-animacao"}`} style={{ "--i": i }}
        onTransitionEnd={(e) => { if (e.target === e.currentTarget && i >= N) setPasso({ i: 0, animar: false }); }}>
        {[...ATLETAS, ...ATLETAS].map((a, k) => <li key={k} className={`atleta${k === i && fase ? ` is-aberto${fase === 2 ? " is-tocado" : ""}` : ""}`}>
          <video src={`/assets/cases/video/ultragrip-atleta-${a.id}.mp4`} poster={`/assets/cases/ultragrip-atleta-${a.id}.webp`} width="360" height="640" muted loop playsInline preload="metadata" tabIndex={-1} />
          <span className="atleta-rotulo">{a.rotulo}</span>
          <span className="atleta-produto">
            <img src={`/assets/cases/ultragrip-mini-${a.mini}.webp`} alt="" width="96" height="96" decoding="async" />
            <span className="atleta-info"><b>{a.nome}</b><span><s>R$&nbsp;{a.antes}</s> R$&nbsp;{a.preco}</span></span>
            <span className="atleta-compra"><span><i>Comprar agora</i></span></span>
          </span>
        </li>)}
      </ul>
    </div>
  </div>;
}
