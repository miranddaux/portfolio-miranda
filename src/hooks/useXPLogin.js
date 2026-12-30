import { useCallback, useEffect, useRef, useState } from "react";

const LOGON_SOUND = "/assets/audio/windows-xp-logon.mp3";
export const WELCOME_DURATION = 2400;

function alreadyEntered() {
  try {
    return sessionStorage.getItem("miranda-entered") === "true";
  } catch {
    return false;
  }
}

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

  // Entrada direta: o navegador só libera áudio depois de um gesto. O som de logon toca
  // uma vez por sessão, no primeiro clique, toque ou tecla, sem segurar a navegação.
  useEffect(() => {
    if (phaseRef.current !== "portfolio" || !shouldGreet() || alreadyEntered()) return;
    const events = ["click", "keydown"];
    const stop = () => events.forEach((e) => document.removeEventListener(e, greet, true));
    function greet() {
      const audio = getAudio();
      if (!audio) return stop();
      // Teclas como Esc não liberam áudio: nesse caso, espera o próximo gesto.
      audio.play()?.then(() => {
        stop();
        try {
          sessionStorage.setItem("miranda-entered", "true");
        } catch {}
      }).catch(() => {});
    }
    getAudio()?.load();
    events.forEach((e) => document.addEventListener(e, greet, true));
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
    try {
      sessionStorage.setItem("miranda-entered", "true");
    } catch {}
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
      sessionStorage.removeItem("miranda-entered");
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
