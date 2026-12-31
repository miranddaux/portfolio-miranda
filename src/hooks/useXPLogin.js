import { useCallback, useEffect, useRef, useState } from "react";

const LOGON_SOUND = "/assets/audio/windows-xp-logon.mp3";
export const WELCOME_DURATION = 2400;

export default function useXPLogin(shouldShowEntry, shouldGreet) {
  const [phase, setPhase] = useState(() =>
    shouldShowEntry() ? "profile" : "portfolio",
  );
  const phaseRef = useRef(phase);
  const audioRef = useRef(null);
  const timerRef = useRef(null);

  function getAudio() {
    if (!audioRef.current && typeof Audio !== "undefined") {
      const audio = new Audio(LOGON_SOUND);
      audio.preload = "auto";
      audio.volume = 0.35;
      audioRef.current = audio;
    }
    return audioRef.current;
  }

  useEffect(() => {
    // Preload only on the entry screen; loading never starts playback.
    if (phase === "profile") getAudio()?.load();
  }, [phase]);

  // Entrada direta: tenta tocar assim que o site abre. Se o navegador bloquear áudio sem gesto
  // (padrão na primeira visita), toca no primeiro clique, toque ou tecla. Sempre uma vez só.
  useEffect(() => {
    if (phaseRef.current !== "portfolio" || !shouldGreet()) return;
    const events = ["pointerdown", "pointerup", "click", "keydown"];
    const stop = () => events.forEach((e) => document.removeEventListener(e, greet, true));
    let tentando = false;
    function greet() {
      const audio = getAudio();
      if (!audio) return stop();
      if (tentando) return;
      tentando = true;
      // Teclas como Esc não liberam áudio: nesse caso, espera o próximo gesto.
      audio.play()?.then(stop).catch(() => { tentando = false; });
    }
    events.forEach((e) => document.addEventListener(e, greet, true));
    greet();
    return stop;
  }, []);

  useEffect(
    () => () => {
      clearTimeout(timerRef.current);
      audioRef.current?.pause();
    },
    [],
  );

  const finish = useCallback(() => {
    if (phaseRef.current !== "welcome") return;
    clearTimeout(timerRef.current);
    phaseRef.current = "portfolio";
    setPhase("portfolio");
    requestAnimationFrame(() => {
      const main = document.getElementById("conteudo");
      main?.setAttribute("tabindex", "-1");
      main?.focus({ preventScroll: true });
    });
  }, []);

  useEffect(() => {
    if (phase !== "welcome") return;
    timerRef.current = setTimeout(finish, WELCOME_DURATION);
    return () => clearTimeout(timerRef.current);
  }, [phase, finish]);

  function playLogonSound() {
    try {
      const audio = getAudio();
      if (!audio) return;
      audio.muted = false;
      audio.currentTime = 0;
      // Called directly by a click/keyboard activation, before any await.
      audio.play()?.catch(() => {});
    } catch {}
  }

  function start() {
    if (phaseRef.current !== "profile") return;
    phaseRef.current = "welcome";
    setPhase("welcome");
    playLogonSound();
  }

  function reset() {
    clearTimeout(timerRef.current);
    audioRef.current?.pause();
    if (audioRef.current) audioRef.current.currentTime = 0;
    phaseRef.current = "profile";
    setPhase("profile");
    try {
      sessionStorage.removeItem("miranda-desktop-alerts");
    } catch {}
    requestAnimationFrame(() =>
      document.querySelector(".xp-entry-profile")?.focus(),
    );
  }

  return {
    phase,
    start,
    finish,
    reset,
  };
}
