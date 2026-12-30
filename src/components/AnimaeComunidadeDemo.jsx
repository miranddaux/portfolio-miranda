import { useEffect, useState } from "react";
import { ArrowLeft, BatteryFull, Bell, Bookmark, Check, Home, MessageSquare, Newspaper, Signal, Wifi } from "lucide-react";
import { DESIGN, useDemoTela } from "./useDemoTela.js";
import "@fontsource/urbanist/latin-400.css";
import "@fontsource/urbanist/latin-500.css";
import "@fontsource/urbanist/latin-600.css";
import "@fontsource/urbanist/latin-700.css";
import "../styles/animae-demo.css";
import "../styles/animae-demo-perfil.css";

// Feed > Comunidade do ANIMAE em código. Loop: a tela rola, a pessoa vota no Goku, a barra enche e o voto conta.
const DRACO = "/assets/cases/animae-thumb-draco.webp";
const TOP = [["Jujutsu Kaisen", "Ação · 8.7", "/assets/cases/animae-thumb-jujutsu.webp"], ["Solo Leveling", "Ação · 8.3", "/assets/cases/animae-thumb-solo.webp"]];
const CICLO = 8400;

export default function AnimaeComunidadeDemo() {
  const { root, screen, animar } = useDemoTela("--ad-scale");
  const [rolou, setRolou] = useState(false);
  const [toque, setToque] = useState(false);
  const [votou, setVotou] = useState(false);

  useEffect(() => {
    const zera = () => { setRolou(false); setToque(false); setVotou(false); };
    zera();
    if (!animar) return undefined;
    let ids = [];
    const at = (ms, fn) => ids.push(setTimeout(fn, ms));
    const volta = () => {
      ids = [];
      zera();
      at(1200, () => setRolou(true));
      at(3000, () => setToque(true));
      at(3250, () => { setToque(false); setVotou(true); });
      at(6800, () => setRolou(false));
      at(CICLO, volta);
    };
    volta();
    return () => ids.forEach(clearTimeout);
  }, [animar]);

  const autor = (acao) => <div className="cm-autor"><img src={DRACO} alt="" width="36" height="36" draggable="false" /><span><b>Draco</b><small>{acao}</small></span></div>;
  return (
    <div ref={root} className="ad-root fd-root cm-root" role="img" aria-label="Demonstração animada do feed da comunidade do ANIMAE: a tela rola, a pessoa vota no Goku em Goku vs Saitama e a barra preenche">
      <div ref={screen} className="ad-screen" style={{ width: DESIGN.width, height: DESIGN.height }} aria-hidden="true">
        <div className="ad-status">
          <span>9:41</span>
          <span className="ad-status-icons"><Signal className="ad-i18" /><Wifi className="ad-i18" /><BatteryFull className="ad-i18" /></span>
        </div>
        <div className={`cm-scroll ${rolou ? "is-rolou" : ""}`}>
          <div className="ad-header-row"><span className="ad-round"><ArrowLeft size={24} /></span><span className="ad-round"><Bell className="ad-i18" /></span></div>
          <p className="fd-h1">Feed</p>
          <div className="fd-tabs cm-tabs"><span>Amigos</span><span className="is-on">Comunidade</span></div>
          <div className="cm-chips"><span className="is-on">Tudo</span><span>Em alta</span><span>Novidades</span><span>Debates</span></div>
          <section className="cm-card">
            {autor("abriu um debate")}
            <p className="cm-pergunta">Goku vs Saitama, quem venceria?</p>
            <div className={`cm-op ${toque ? "is-press" : ""} ${votou ? "is-voto" : ""}`}><i /><span>Goku {votou && <Check size={16} />}</span><b>{votou ? "100%" : ""}</b></div>
            <div className="cm-op"><i /><span>Saitama</span><b>{votou ? "0%" : ""}</b></div>
            <div className="cm-pe"><span key={votou ? "s" : "n"} className={votou ? "is-pop" : ""}>{votou ? "1 voto" : "0 votos"}</span><span className="cm-opinar"><MessageSquare className="fd-i20" />Opinar</span></div>
          </section>
          <section className="cm-card">
            {autor("top animes da semana")}
            {TOP.map(([nome, info, img], i) => <div key={nome} className="cm-top"><em>{i + 1}</em><img src={img} alt="" width="44" height="44" draggable="false" /><span><b>{nome}</b><small>{info}</small></span></div>)}
          </section>
        </div>
        <nav className="ad-nav">
          <span className="ad-nav-item"><Home size={24} />Home</span>
          <span className="ad-nav-item is-on"><Newspaper size={24} />Feed</span>
          <span className="ad-nav-item"><Bookmark className="ad-i28" />Minha Lista</span>
          <span className="ad-nav-item"><img src="/assets/cases/animae-avatar.webp" alt="" width="28" height="28" className="ad-avatar" />Perfil</span>
        </nav>
      </div>
    </div>
  );
}
