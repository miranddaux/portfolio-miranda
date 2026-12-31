import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { alternarTelaCheia } from "../hooks/useTelaCheia";

// Menu do botão direito, no estilo do Windows XP.
// Links, campos, texto selecionado e aplicativos (Paint, jogos, players) continuam com o menu próprio.
const FORA = `a[href], input, textarea, select, [contenteditable], video, canvas, [aria-labelledby="paint-title"], [aria-labelledby="minas-title"], [aria-labelledby="pinball-title"], [aria-labelledby="doom-title"], .janela-player, .janela-headspace, .menu-iniciar, .menu-contexto, .proto-overlay, .dd-fundo`;
export const ORDENS = [["original", "Ordem original"], ["az", "Nome (A a Z)"], ["za", "Nome (Z a A)"]];

export function pontoDoMenu(e) {
  if (e.pointerType === "touch" || e.nativeEvent?.pointerType === "touch") return null;
  if (e.target.closest?.(FORA) || String(window.getSelection?.() || "").trim()) return null;
  e.preventDefault();
  // Tecla de menu do teclado: sem coordenada, abre junto do item em foco.
  if (!e.clientX && !e.clientY) {
    const r = e.target.getBoundingClientRect();
    return { x: r.left + 16, y: r.top + 16 };
  }
  return { x: e.clientX, y: e.clientY };
}

export default function MenuContexto({ ponto, ordem, crt, temJanela, aoOrdenar, aoRedefinir, aoMostrar, aoVersao, aoCrt, aoFechar }) {
  const raiz = useRef(null);
  const [sub, setSub] = useState(false);
  const [pos, setPos] = useState({ left: ponto.x, top: ponto.y, esquerda: false });

  // Nunca sai da tela: perto das bordas, abre para o outro lado.
  useLayoutEffect(() => {
    const { offsetWidth: w, offsetHeight: h } = raiz.current;
    setPos({
      left: Math.max(0, ponto.x + w > innerWidth ? ponto.x - w : ponto.x),
      top: Math.max(0, ponto.y + h > innerHeight ? ponto.y - h : ponto.y),
      esquerda: ponto.x + w * 2 > innerWidth,
    });
    setSub(false);
    raiz.current.focus({ preventScroll: true });
  }, [ponto]);

  useEffect(() => {
    const fora = (e) => { if (!raiz.current?.contains(e.target)) aoFechar(); };
    document.addEventListener("pointerdown", fora, true);
    window.addEventListener("resize", aoFechar);
    window.addEventListener("blur", aoFechar);
    return () => {
      document.removeEventListener("pointerdown", fora, true);
      window.removeEventListener("resize", aoFechar);
      window.removeEventListener("blur", aoFechar);
    };
  }, [aoFechar]);

  const usar = (fn) => () => { aoFechar(); fn(); };
  const teclas = (e) => {
    const lista = [...(document.activeElement?.closest(".mc-sub") || raiz.current).querySelectorAll(":scope > button:not(:disabled), :scope > .mc-grupo > button")];
    const i = lista.indexOf(document.activeElement);
    const ir = { ArrowDown: i + 1, ArrowUp: i < 0 ? lista.length - 1 : i - 1, Home: 0, End: lista.length - 1 }[e.key];
    if (ir !== undefined) { e.preventDefault(); lista[(ir + lista.length) % lista.length]?.focus(); return; }
    if (e.key === "Escape" || e.key === "Tab") { e.preventDefault(); aoFechar(); return; }
    if (e.key === "ArrowRight" && document.activeElement?.getAttribute("aria-haspopup")) {
      e.preventDefault();
      flushSync(() => setSub(true)); // a lista já existe quando a próxima tecla chega
      raiz.current?.querySelector(".mc-sub button")?.focus();
    }
    if (e.key === "ArrowLeft" && document.activeElement?.closest(".mc-sub")) {
      e.preventDefault(); setSub(false); raiz.current.querySelector("[aria-haspopup]")?.focus();
    }
  };

  return (
    <div ref={raiz} className="menu-contexto" role="menu" aria-label="Área de trabalho" tabIndex={-1} style={{ left: pos.left, top: pos.top }} onKeyDown={teclas} onContextMenu={(e) => e.preventDefault()}>
      <div className="mc-grupo" onMouseEnter={() => setSub(true)} onMouseLeave={() => setSub(false)}>
        <button type="button" role="menuitem" aria-haspopup="menu" aria-expanded={sub} onClick={() => setSub(true)}>Organizar ícones por<i aria-hidden="true" className="mc-seta" /></button>
        {sub && <div className={`menu-contexto mc-sub${pos.esquerda ? " is-esquerda" : ""}`} role="menu" aria-label="Organizar ícones por">
          {ORDENS.map(([id, nome]) => <button key={id} type="button" role="menuitemradio" aria-checked={ordem === id} onClick={usar(() => aoOrdenar(id))}>{nome}</button>)}
        </div>}
      </div>
      <hr />
      <button type="button" role="menuitem" disabled>Colar</button>
      <hr />
      <button type="button" role="menuitem" onClick={usar(aoRedefinir)}>Redefinir área de trabalho</button>
      <button type="button" role="menuitem" disabled={!temJanela} onClick={usar(aoMostrar)}>Mostrar área de trabalho</button>
      <hr />
      <button type="button" role="menuitem" onClick={usar(aoVersao)}><img src="/assets/xp/apps/prompt.png" alt="" width="16" height="16" />Verificar versão</button>
      <hr />
      <button type="button" role="menuitem" onClick={usar(() => location.reload())}>Atualizar página</button>
      <button type="button" role="menuitemcheckbox" aria-checked={crt} onClick={usar(aoCrt)}>Efeito CRT</button>
      <button type="button" role="menuitem" onClick={usar(alternarTelaCheia)}>{document.fullscreenElement ? "Sair da tela cheia" : "Tela cheia"}</button>
    </div>
  );
}
