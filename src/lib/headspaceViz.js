// Visualizações da Headspace, no espírito dos players de 2000 (WMP, Winamp): poucos pixels, cor chapada e sem brilho neon.
// Todas leem as frequências e a onda reais do AnalyserNode.
export const MODOS = ["Barras de espectro", "Ondas circulares", "MilkDrop retrô", "Osciloscópio"];

const TAU = Math.PI * 2;
const media = (dados, de, ate) => {
  let s = 0;
  for (let i = de; i < ate; i++) s += dados[i];
  return s / Math.max(1, ate - de) / 255;
};
// Agrupa as frequências em N faixas com escala quase logarítmica (graves ocupam menos espaço que na escala linear).
const faixas = (dados, n) => {
  const max = 640, out = new Array(n);
  for (let i = 0; i < n; i++) {
    const a = Math.floor(2 + (max - 2) * ((i / n) ** 1.8)), b = Math.max(a + 1, Math.floor(2 + (max - 2) * (((i + 1) / n) ** 1.8)));
    out[i] = media(dados, a, b);
  }
  return out;
};
// Amostra da onda entre -1 e 1.
const amostra = (onda, k) => (onda[Math.floor(k * (onda.length - 1))] - 128) / 128;

// Tela pequena que se realimenta: o quadro anterior volta ampliado e mais escuro, como nos visualizadores da época.
function criarEco() {
  const criar = () => { const c = document.createElement("canvas"); return { c, x: c.getContext("2d") }; };
  const frente = criar(), copia = criar();
  return function eco(w, h, { zoom, giro, apagar }) {
    if (frente.c.width !== w || frente.c.height !== h) {
      for (const t of [frente, copia]) { t.c.width = w; t.c.height = h; t.x.fillStyle = "#000"; t.x.fillRect(0, 0, w, h); }
    }
    copia.x.drawImage(frente.c, 0, 0);
    const x = frente.x;
    x.save();
    x.translate(w / 2, h / 2); x.rotate(giro); x.scale(zoom, zoom);
    x.drawImage(copia.c, -w / 2, -h / 2);
    x.restore();
    x.fillStyle = `rgba(0, 0, 0, ${apagar})`; x.fillRect(0, 0, w, h);
    return frente;
  };
}

export function criarVisualizador() {
  const COLUNAS = 24, LINHAS = 20;
  const niveis = new Array(COLUNAS).fill(0), picos = new Array(COLUNAS).fill(0), espera = new Array(COLUNAS).fill(0);
  const ecoCirculos = criarEco(), ecoMilk = criarEco();
  let fase = 0, quadro = 0;

  // 1. Espectro de LED: blocos verdes, amarelos e vermelhos, com o pico que segura e cai.
  function barras(ctx, w, h, freq) {
    ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
    const b = faixas(freq, COLUNAS), mx = w * 0.06, my = h * 0.1;
    const cw = (w - mx * 2) / COLUNAS, ch = (h - my * 2) / LINHAS;
    for (let i = 0; i < COLUNAS; i++) {
      const alvo = Math.min(LINHAS, Math.round(b[i] * LINHAS * 1.1));
      niveis[i] = alvo > niveis[i] ? alvo : Math.max(alvo, niveis[i] - 0.6);
      if (niveis[i] >= picos[i]) { picos[i] = niveis[i]; espera[i] = 24; }
      else if (espera[i] > 0) espera[i]--;
      else picos[i] = Math.max(0, picos[i] - 0.22);
      const x = Math.round(mx + i * cw), lw = Math.max(1, Math.round(cw) - 2), pico = Math.round(picos[i]);
      for (let j = 0; j < LINHAS; j++) {
        const aceso = j < Math.round(niveis[i]), zona = j >= 17 ? 2 : j >= 13 ? 1 : 0;
        ctx.fillStyle = pico > 0 && j === pico - 1 && !aceso ? "#d8d8c8"
          : aceso ? ["#18c020", "#e8d020", "#e83018"][zona] : ["#06200a", "#262206", "#280a06"][zona];
        ctx.fillRect(x, Math.round(h - my - (j + 1) * ch), lw, Math.max(1, Math.round(ch) - 2));
      }
    }
  }

  // 2. Ondas circulares: a própria onda fechada em anel; cada quadro empurra os anteriores para fora.
  function circulos(ctx, w, h, freq, onda) {
    const W = Math.max(80, Math.round(w / 2)), H = Math.max(60, Math.round(h / 2)), graves = media(freq, 1, 12);
    const { c, x } = ecoCirculos(W, H, { zoom: 1.022 + graves * 0.02, giro: 0.003, apagar: 0.022 });
    fase += 0.01;
    const base = Math.min(W, H) * (0.13 + graves * 0.12);
    // Um anel novo a cada 7 quadros: as ondas saem separadas, como na água.
    if (quadro++ % 7 === 0) {
      x.beginPath();
      for (let i = 0; i <= 128; i++) {
        const k = i / 128, junta = Math.min(1, (1 - k) * 8); // suaviza a emenda do anel
        const r = base * (1 + (amostra(onda, k * 0.5) * junta + amostra(onda, 0) * (1 - junta)) * 0.4), a = k * TAU;
        if (i === 0) x.moveTo(W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r); else x.lineTo(W / 2 + Math.cos(a) * r, H / 2 + Math.sin(a) * r);
      }
      x.strokeStyle = ["#7ab648", "#c9c24a", "#4a9a8c"][Math.floor(quadro / 42) % 3]; x.lineWidth = 2; x.stroke();
    }
    ctx.imageSmoothingEnabled = false; ctx.drawImage(c, 0, 0, w, h); ctx.imageSmoothingEnabled = true;
  }

  // 3. MilkDrop: túnel espelhado em quatro, com a cor passando devagar pela paleta.
  function milk(ctx, w, h, freq, onda) {
    const W = Math.max(80, Math.round(w / 2)), H = Math.max(60, Math.round(h / 2)), graves = media(freq, 1, 10);
    const { c, x } = ecoMilk(W, H, { zoom: 1.03 + graves * 0.04, giro: 0.012 * Math.sin(fase * 0.5), apagar: 0.05 });
    fase += 0.012;
    // Paleta de protetor de tela: vai do laranja ao azul e volta, sem passar pelo roxo neon.
    const tom = 115 + Math.sin(fase * 0.35 + 2.4) * 90;
    x.lineWidth = 2;
    if (quadro++ % 3 === 0)
    [[1, 1, 0], [-1, -1, 0], [1, -1, 48], [-1, 1, 48]].forEach(([sx, sy, d]) => {
      x.save(); x.translate(W / 2, H / 2); x.rotate(fase * 0.4); x.scale(sx, sy);
      x.strokeStyle = `hsl(${tom - d}, 62%, ${44 + graves * 16}%)`;
      x.beginPath();
      for (let i = 0; i <= 64; i++) {
        const k = i / 64, px = k * W * 0.32, py = H * 0.06 + Math.sin(k * Math.PI) * H * 0.14 + amostra(onda, k) * H * 0.3;
        if (i === 0) x.moveTo(px, py); else x.lineTo(px, py);
      }
      x.stroke(); x.restore();
    });
    ctx.imageSmoothingEnabled = false; ctx.drawImage(c, 0, 0, w, h); ctx.imageSmoothingEnabled = true;
  }

  // 4. Osciloscópio de fósforo: grade com marcações, um traço só e o rastro que apaga aos poucos.
  function osciloscopio(ctx, w, h, onda) {
    ctx.fillStyle = "rgba(4, 20, 12, 0.32)"; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = "#12402a";
    const px = Math.round(w / 2), py = Math.round(h / 2);
    for (let i = 1; i < 10; i++) ctx.fillRect(Math.round((w / 10) * i), 0, 1, h);
    for (let i = 1; i < 8; i++) ctx.fillRect(0, Math.round((h / 8) * i), w, 1);
    ctx.fillStyle = "#236b46";
    ctx.fillRect(px, 0, 1, h); ctx.fillRect(0, py, w, 1);
    for (let i = 1; i < 50; i++) ctx.fillRect(Math.round((w / 50) * i), py - 2, 1, 5);
    for (let i = 1; i < 40; i++) ctx.fillRect(px - 2, Math.round((h / 40) * i), 5, 1);
    // Começa sempre numa subida pelo zero, para o traço não tremer de um lado para o outro.
    const metade = onda.length >> 1;
    let ini = 0;
    for (let i = 1; i < metade; i++) if (onda[i - 1] < 128 && onda[i] >= 128) { ini = i; break; }
    ctx.beginPath();
    for (let i = 0; i < metade; i += 2) {
      const x = (i / (metade - 2)) * w, y = h / 2 - ((onda[ini + i] - 128) / 128) * h * 0.42;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(48, 176, 96, 0.4)"; ctx.lineWidth = 4; ctx.stroke();
    ctx.strokeStyle = "#a8f0b8"; ctx.lineWidth = 1.5; ctx.stroke();
  }

  return function desenhar(modo, ctx, w, h, freq, onda) {
    if (modo === 0) barras(ctx, w, h, freq);
    else if (modo === 1) circulos(ctx, w, h, freq, onda);
    else if (modo === 2) milk(ctx, w, h, freq, onda);
    else osciloscopio(ctx, w, h, onda);
  };
}
