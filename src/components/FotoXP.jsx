import { useEffect, useState } from "react";

/**
 * Foto do perfil: revelação curta e suave, de cima para baixo, assim que o arquivo termina de carregar.
 * O efeito roda só na primeira vez da visita (sessionStorage); depois a foto já aparece carregada.
 */
const CHAVE = "miranda-foto-carregada";
const jaViu = () => {
  try {
    return sessionStorage.getItem(CHAVE) === "1";
  } catch {
    return false;
  }
};

export default function FotoXP({ src, alt = "", largura, altura, aoErro, atraso = 0 }) {
  const [vista] = useState(jaViu);
  const [pronta, setPronta] = useState(false);
  useEffect(() => {
    try {
      sessionStorage.setItem(CHAVE, "1");
    } catch {}
  }, []);
  return (
    <span className={`foto-xp${vista ? " is-vista" : pronta ? " is-pronta" : ""}`} style={{ "--foto-atraso": `${atraso}ms` }}>
      <img ref={(el) => { if (el?.complete && el.naturalWidth) setPronta(true); }} onLoad={() => setPronta(true)} src={src} alt={alt} width={largura} height={altura} onError={aoErro} draggable="false" />
    </span>
  );
}
