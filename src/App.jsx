import { useEffect, useLayoutEffect, useState } from "react";
import Header from "./components/Header";
import Home from "./pages/Home";
import XPDesktop from "./pages/XPDesktop";
import { useAtalhoTelaCheia } from "./hooks/useTelaCheia";
import CasePage from "./pages/CasePage";
import XPWelcome from "./pages/XPWelcome";
import XPGreeting from "./pages/XPGreeting";
import useXPLogin from "./hooks/useXPLogin";
import { CASES } from "./data/cases";
import { getCaseStudy } from "./data/caseStudies.js";
import { applySeo, pageFor } from "./data/seo.js";
import { rota } from "./lib/rota.js";
function initialMode() {
  // Refresh é uma nova sessão de desktop. Links diretos de cases continuam compartilháveis.
  const recarregou = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  if (recarregou || (rota() === '/' && location.hash)) history.replaceState(null, '', '/');
  return "xp";
}
// A Home abre direto no desktop. A tela de contas só aparece em Sair, Reiniciar ou ?entrada=1.
function initialWelcome() {
  return rota() === "/" && new URLSearchParams(location.search).get("entrada") === "1";
}
export default function App() {
  useAtalhoTelaCheia();
  const [mode, setMode] = useState(initialMode);
  const login = useXPLogin(initialWelcome, () => rota() === "/");
  const showWelcome = login.phase !== "portfolio";
  const [path, setPath] = useState(rota);
  useEffect(() => {
    const sync = () => setPath(rota());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  function navigate(href) {
    if (location.pathname + location.hash !== href) history.pushState(null, "", href);
    setPath(rota());
  }
  const project = CASES.find((c) => path === `/cases/${c.id}`);
  // Todo endereço abre dentro do desktop. Sem case pronto (ou sem página), a janela mostra um aviso.
  const study = getCaseStudy(project?.id)
    || (project ? { id: project.id, title: project.title, aviso: "Este case está em construção." }
      : path !== "/" ? { id: "404", title: "Página não encontrada", aviso: "Este endereço não existe no portfólio." } : undefined);
  const xpHome = mode === "xp";
  useEffect(() => {
    if (path === "/") {
      applySeo(pageFor("/"));
    }
  }, [path]);
  useLayoutEffect(() => {
    document.documentElement.dataset.mode = mode;
    document.documentElement.dataset.layout = xpHome && !showWelcome ? "desktop" : "document";
    document.documentElement.dataset.screen = showWelcome
      ? "welcome"
      : "portfolio";
    document.querySelector('meta[name="theme-color"]').content = showWelcome
      ? "#002697"
      : mode === "xp"
        ? "#002697"
        : mode === "noite"
          ? "#191817"
          : "#f5f0ea";
    try {
      localStorage.setItem("miranda-mode", mode);
    } catch {}
  }, [mode, showWelcome, xpHome]);

  function enterPortfolio() {
    setMode("xp");
    login.start();
  }

  function showEntry() {
    history.replaceState(null, '', '/');
    setPath('/');
    login.reset();
    window.scrollTo({ top: 0 });
  }

  if (login.phase === "welcome")
    return <XPGreeting />;
  if (login.phase === "profile")
    return (
      <XPWelcome onEnter={enterPortfolio} />
    );
  return (
    <>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className={`site-shell ${xpHome ? "is-xp-desktop" : ""}`}>
        {!xpHome && (
          <Header mode={mode} setMode={setMode} onShowWelcome={showEntry} />
        )}
        {xpHome ? (
          <XPDesktop setMode={setMode} onShowWelcome={showEntry} project={study} onNavigate={navigate} />
        ) : project ? (
          <CasePage project={project} />
        ) : path === "/" ? (
          <Home />
        ) : (
          <main className="case-page section-width" id="conteudo">
            <h1>Página não encontrada</h1>
            <a className="btn btn-outline" href="/">Voltar ao portfólio</a>
          </main>
        )}
        {mode !== "xp" && (
          <footer className="footer section-width">
            <span>© 2026 Thiago Miranda</span>
            <span>Feito no Figma e no código, com apoio de IA.</span>
            <a href="#conteudo">Voltar ao topo ↑</a>
          </footer>
        )}
      </div>
    </>
  );
}
