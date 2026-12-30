import { useEffect, useLayoutEffect, useRef, useState } from "react";

// Tags de época no topo (referência: pedrobelleza.com). Só as tags: por enquanto existe apenas a versão 2001.
// Quando uma época ganhar página, basta trocar `pronta` e ligar a navegação em `escolher`.
// No computador ela desce da borda de cima; no celular fica acima da barra de tarefas, para não cobrir os controles da janela.
// Cada ano pinta a pílula com a cara da sua época (epocas.css). 20XX é o futuro no jeito dos videogames.
export const EPOCAS = [
  { ano: "2001", nome: "Windows XP e MSN", pronta: true },
  { ano: "2006", nome: "Orkut e Web 2.0" },
  { ano: "2016", nome: "Pokémon GO, Tumblr e vaporwave" },
  { ano: "2026", nome: "Era da IA" },
  { ano: "20XX", nome: "Fase secreta" },
];
const ATUAL = 0;

export default function BarraEpocas({ oculta = false }) {
  const barra = useRef(null);
  const sumir = useRef(0);
  const voltar = useRef(0);
  const [visivel, setVisivel] = useState(false);
  const [sel, setSel] = useState(ATUAL);
  const [pilula, setPilula] = useState({ x: 0, w: 0 });

  useEffect(() => {
    const fechar = (ms) => {
      clearTimeout(sumir.current);
      sumir.current = setTimeout(() => {
        if (barra.current?.matches(":hover") || barra.current?.contains(document.activeElement)) { fechar(1200); return; }
        setVisivel(false);
      }, ms);
    };
    const mostrar = (ms) => { setVisivel(true); fechar(ms); };
    const mover = (e) => { if (e.pointerType === "mouse" && e.clientY < 32) mostrar(1400); };
    // No toque: a barra de título chama as épocas; tocar em qualquer outro lugar recolhe.
    const tocar = (e) => {
      if (e.pointerType === "mouse" || barra.current?.contains(e.target)) return;
      if (e.clientY < 40 && !e.target.closest?.("button, a")) mostrar(3600);
      else { clearTimeout(sumir.current); setVisivel(false); }
    };
    const entrada = setTimeout(() => mostrar(4200), 900);
    window.addEventListener("pointermove", mover, { passive: true });
    window.addEventListener("pointerdown", tocar, { passive: true });
    return () => {
      [entrada, sumir.current, voltar.current].forEach(clearTimeout);
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerdown", tocar);
    };
  }, []);

  useLayoutEffect(() => {
    const medir = () => { const b = barra.current?.querySelectorAll("button")[sel]; if (b) setPilula({ x: b.offsetLeft, w: b.offsetWidth }); };
    medir();
    window.addEventListener("resize", medir);
    return () => window.removeEventListener("resize", medir);
  }, [sel]);

  // Época sem página: a pílula vai até o ano, avisa e volta para 2001.
  const escolher = (i, e) => {
    clearTimeout(voltar.current);
    setSel(i);
    if (e.detail) e.currentTarget.blur();
    if (!EPOCAS[i].pronta) voltar.current = setTimeout(() => setSel(ATUAL), 2400);
  };
  const { nome, pronta } = EPOCAS[sel];

  return <nav ref={barra} className={`epocas${visivel && !oculta ? " is-visivel" : ""}`} aria-label="Épocas do portfólio" onFocus={() => setVisivel(true)} onBlur={() => { clearTimeout(sumir.current); sumir.current = setTimeout(() => setVisivel(false), 1400); }}>
    <div className="epocas-trilho">
      <span className={`epocas-pilula is-${EPOCAS[sel].ano.toLowerCase()}`} aria-hidden="true" style={{ width: pilula.w, transform: `translateX(${pilula.x}px)` }} />
      {EPOCAS.map((e, i) => <button key={e.ano} type="button" className={i === sel ? `is-atual is-${e.ano.toLowerCase()}` : ""} aria-current={i === ATUAL ? "true" : undefined} title={e.nome} aria-label={`${e.ano}, ${e.nome}${e.pronta ? "" : ", em breve"}`} onClick={(ev) => escolher(i, ev)}>{e.ano}</button>)}
    </div>
    <p className={`epocas-aviso${pronta ? "" : " is-visivel"}`} role="status">{pronta ? "" : `${nome} · em breve`}</p>
  </nav>;
}
