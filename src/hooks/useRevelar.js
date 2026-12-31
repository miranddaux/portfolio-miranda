import { useLayoutEffect } from "react";

// Blocos que surgem quando entram na tela. Só opacidade e deslocamento: nada muda de tamanho nem empurra o texto.
const ALVOS = ".case-document-header, .case-draco-banner, .case-document > .case-frame, .case-overview-card, .case-stage-head, .case-stage-body > :not(.case-stories, .case-decisions), .case-decision, .case-story-text, .case-story > .case-frame, .case-story-wide > .case-frame, .case-flow-text, .case-flow-frame, .case-document-footer";

export function useRevelar(raiz, chave) {
  useLayoutEffect(() => {
    const el = raiz.current;
    // Sem suporte ou com movimento reduzido, tudo já nasce visível.
    if (!el || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    // O que já está na tela ao abrir aparece na hora, sem animação.
    // Telas animadas ficam de fora: já têm movimento próprio.
    const alvos = [...el.querySelectorAll(ALVOS)].filter((alvo) => alvo.getBoundingClientRect().top > innerHeight && !alvo.querySelector(".has-demo, .atletas, .esportes"));
    const mostrar = (alvo) => { alvo.dataset.revelar = "visivel"; io.unobserve(alvo); };
    const io = new IntersectionObserver((entradas) => entradas.forEach((e) => {
      // Rolagem muito rápida: o que já ficou para trás também aparece.
      if (e.isIntersecting || e.boundingClientRect.bottom < (e.rootBounds?.top ?? 0)) mostrar(e.target);
    }), { rootMargin: "0px 0px -48px 0px" });
    alvos.forEach((alvo) => { alvo.dataset.revelar = "espera"; io.observe(alvo); });
    // Foco pelo teclado nunca cai em algo invisível.
    const foco = (e) => { const alvo = e.target.closest?.("[data-revelar='espera']"); if (alvo) mostrar(alvo); };
    el.addEventListener("focusin", foco);
    return () => {
      io.disconnect();
      el.removeEventListener("focusin", foco);
      alvos.forEach((alvo) => delete alvo.dataset.revelar);
    };
  }, [raiz, chave]);
}
