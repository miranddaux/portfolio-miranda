import { useEffect, useState } from "react";
import { BatteryFull, Bookmark, Clock, Flame, Home, Lock, Newspaper, Popcorn, Signal, Tv, Trophy, Users, Wifi, Bird, Globe, BookMarked } from "lucide-react";
import { DESIGN, useDemoTela } from "./useDemoTela.js";
import "@fontsource/urbanist/latin-400.css";
import "@fontsource/urbanist/latin-500.css";
import "@fontsource/urbanist/latin-600.css";
import "@fontsource/urbanist/latin-700.css";
import "../styles/animae-demo.css";
import "../styles/animae-demo-perfil.css";

// Perfil do ANIMAE em código. Só animação de entrada, em loop: os números contam, a barra de XP enche e as conquistas
// aparecem uma a uma. Sem rolagem e sem toque. Os textos e números são os da tela original.
const STATS = [["Animes", 47, Tv, "#ff5c02"], ["Quiz", 12, BookMarked, "#3c7bff"], ["Horas", 890, Clock, "#ff2e93"], ["Amigos", 34, Users, "#ff9f2a"]];
const CONQUISTAS = [["Shonen Master", Trophy], ["Marathon King", Popcorn], ["Social Butterfly", Bird], ["Speed Reader", Globe]];
const XP = 2750;
const PASSOS = 24;
const CICLO = 9000;

export default function AnimaePerfilDemo() {
  const { root, screen, animar } = useDemoTela("--ad-scale");
  const [conta, setConta] = useState(1);
  const [abertas, setAbertas] = useState(CONQUISTAS.length);

  useEffect(() => {
    if (!animar) { setConta(1); setAbertas(CONQUISTAS.length); return undefined; }
    let ids = [];
    const at = (ms, fn) => ids.push(setTimeout(fn, ms));
    const volta = () => {
      ids = [];
      setConta(0);
      setAbertas(0);
      for (let i = 1; i <= PASSOS; i++) at(300 + i * 50, () => setConta(1 - (1 - i / PASSOS) ** 3));
      CONQUISTAS.forEach((_, i) => at(1100 + i * 180, () => setAbertas(i + 1)));
      at(CICLO, volta);
    };
    volta();
    return () => ids.forEach(clearTimeout);
  }, [animar]);

  return (
    <div ref={root} className="ad-root pf-root" role="img" aria-label="Demonstração animada da tela Perfil do ANIMAE: os números contam, a barra de XP enche e as conquistas aparecem uma a uma">
      <div ref={screen} className="ad-screen" style={{ width: DESIGN.width, height: DESIGN.height }} aria-hidden="true">
        <div className="ad-status pf-status">
          <span>9:41</span>
          <span className="ad-status-icons"><Signal className="ad-i18" /><Wifi className="ad-i18" /><BatteryFull className="ad-i18" /></span>
        </div>
        <div>
          <img className="pf-topo" src="/assets/cases/animae-perfil-topo.webp" alt="" width="430" height="289" draggable="false" />
          <div className="pf-linha"><b>Suas estatísticas</b><span className="ah-link">Ver todos</span></div>
          <div className="pf-stats">
            {STATS.map(([nome, n, Icone, cor]) => <div key={nome} className="pf-stat"><Icone size={24} color={cor} /><strong>{Math.round(n * conta)}</strong><span>{nome}</span></div>)}
          </div>
          <div className="pf-xp">
            <div className="pf-xp-topo"><span>{Math.round(XP * conta).toLocaleString("pt-BR")} / 4.000 XP</span><em>Lv. 13 em breve</em></div>
            <div className="pf-barra"><i style={{ width: `${72 * conta}%` }} /></div>
            <small>Otaku Avançado</small>
          </div>
          <div className="pf-dias"><Flame size={32} color="#ff5c02" fill="#ff5c02" /><b>4&nbsp; dias seguidos</b></div>
          <div className="pf-semana">
            <span className="pf-feitos">{[0, 1, 2, 3].map((d) => <i key={d} className={conta > (d + 1) / 5 ? "is-on" : ""}><Flame size={16} /></i>)}</span>
            <i /><i /><i />
          </div>
          <div className="pf-linha pf-linha-c"><b>Conquistas</b><span className="ah-link">Ver todos</span></div>
          <div className="pf-conq">
            {CONQUISTAS.map(([nome, Icone], i) => <div key={nome} className={`${i === 3 ? "is-off" : ""} ${i < abertas ? "is-dentro" : ""}`}>
              <span className="pf-conq-card">{i === 3 && <Lock className="pf-cadeado" size={16} />}<Icone size={48} strokeWidth={1.75} /></span>
              <span className="pf-conq-nome">{nome}</span>
            </div>)}
          </div>
        </div>
        <nav className="ad-nav">
          <span className="ad-nav-item"><Home size={24} />Home</span>
          <span className="ad-nav-item"><Newspaper size={24} />Feed</span>
          <span className="ad-nav-item"><Bookmark className="ad-i28" />Minha Lista</span>
          <span className="ad-nav-item is-on"><img src="/assets/cases/animae-avatar.webp" alt="" width="28" height="28" className="ad-avatar" />Perfil</span>
        </nav>
      </div>
    </div>
  );
}
