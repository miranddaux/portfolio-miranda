// Uma única fila de reprodução: só o pedido mais recente pode alterar o player.
const normalizar = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
export function selecionarPrevia(faixa, results) {
  const titulo = normalizar(faixa.titulo), artista = normalizar(faixa.artista).replace(/^the/, '');
  return results.find(x => x.previewUrl && normalizar(x.trackName).startsWith(titulo) && normalizar(x.artistName).replace(/^the/, '') === artista)?.previewUrl;
}
const pausa = (ms) => new Promise((ok) => setTimeout(ok, ms));
// Baixa a prévia inteira (30 s) antes de tocar. A conexão com a Apple às vezes cai no meio (ERR_CONNECTION_RESET):
// tentar de novo na hora resolve, e com o arquivo completo a música não trava no meio.
export async function baixarPrevia(url, signal, esperas = [100, 200, 300, 500, 800, 1000]) {
  for (let i = 0; ; i++) {
    try {
      const res = await fetch(url, { signal });
      if (!res.ok) throw Object.assign(new Error('A prévia está indisponível no momento.'), { status: res.status });
      return URL.createObjectURL(await res.blob());
    } catch (erro) {
      if (erro.name === 'AbortError' || (erro.status >= 400 && erro.status < 500)) throw erro;
      if (i >= esperas.length) throw Object.assign(new Error('A conexão com o servidor de música caiu.'), { transitorio: true });
      await pausa(esperas[i]);
    }
  }
}
export async function buscarPrevia(faixa, signal) {
  const params = new URLSearchParams({ term: `${faixa.artista} ${faixa.titulo}`, media: 'music', entity: 'song', limit: '25' });
  const res = await fetch(`https://itunes.apple.com/search?${params}`, { signal });
  if (!res.ok) throw Object.assign(new Error('A busca de prévias está indisponível.'), { transitorio: res.status === 403 || res.status === 429 || res.status >= 500 });
  const url = selecionarPrevia(faixa, (await res.json()).results || []);
  if (!url) throw new Error('Esta música está sem prévia disponível.');
  return baixarPrevia(url, signal);
}

// Retentativas limitadas da mesma faixa. Trocar, pausar ou fechar invalida a recuperação.
export function criarReproducao({ audio, preparar = () => {}, resolver = buscarPrevia, baixar = baixarPrevia, estado, aoDesistir = () => {}, atrasos = [400, 1200] }) {
  let pedido = 0, pendente = false, carregada = null, selecionada = null, busca, timer, timerTocar, retentativa, encerrado = false;
  let repeticoes = 0, recuperando = false;
  const cache = new Map();
  const soltar = (id) => { const url = cache.get(id)?.url; cache.delete(id); if (url?.startsWith('blob:')) URL.revokeObjectURL(url); };
  const guardar = (id, url) => {
    cache.set(id, { url, data: Date.now() });
    if (cache.size > 12) soltar(cache.keys().next().value);
  };
  const avisar = (aviso = '', buscando = false) => { if (!encerrado) estado({ aviso, buscando }); };
  const cancelar = () => {
    ++pedido; busca?.abort(); clearTimeout(timer); clearTimeout(timerTocar); clearTimeout(retentativa);
    pendente = false; recuperando = false;
  };
  function falha(id, transitorio, mensagem = 'A prévia está indisponível no momento.') {
    if (id !== pedido || encerrado || recuperando) return;
    clearTimeout(timerTocar);
    soltar(selecionada?.id); carregada = null;
    if (transitorio && repeticoes < atrasos.length && selecionada) {
      recuperando = true; pendente = true;
      const faixa = selecionada, tentativa = repeticoes + 1;
      audio.pause(); audio.removeAttribute('src'); audio.load();
      avisar('Reconectando a prévia…', true);
      retentativa = setTimeout(() => {
        if (id === pedido && !encerrado) carregar(faixa, tentativa);
      }, atrasos[repeticoes]);
    } else {
      pendente = false;
      avisar(`${mensagem} Clique em Tocar para tentar novamente ou importe uma música.`);
      aoDesistir(selecionada);
    }
  }
  async function tocar(id = pedido) {
    if (!audio.src || id !== pedido || encerrado) return;
    clearTimeout(timerTocar);
    // Também recupera uma conexão que nunca chega a resolver o play().
    timerTocar = setTimeout(() => falha(id, true), 8000);
    try {
      // O motor de som pode nunca responder (aparelho sem saída de áudio): espera no máximo 1 s e segue.
      const pronto = Promise.race([Promise.resolve(preparar()).catch(() => {}), new Promise((ok) => setTimeout(ok, 1000))]);
      await Promise.all([pronto, audio.play()]);
      if (id === pedido && !recuperando) { clearTimeout(timerTocar); avisar(); }
    } catch (erro) {
      if (id !== pedido || encerrado || recuperando) return;
      clearTimeout(timerTocar);
      // Troca/pausa já invalida o pedido acima. Um abort da seleção atual pode ser recuperado.
      if (erro.name === 'NotAllowedError') avisar('Clique em Tocar para permitir o áudio.');
      else falha(id, true);
    }
  }
  async function carregar(faixa, tentativa = 0) {
    cancelar();
    const id = pedido;
    repeticoes = tentativa;
    selecionada = faixa; carregada = null; audio.pause();
    // Nunca deixar a faixa anterior tocar com o nome da nova seleção.
    audio.removeAttribute('src'); audio.load();
    try { Promise.resolve(preparar()).catch(() => {}); } catch { /* tocar() informa a falha persistente. */ }
    // O endereço da prévia já vem salvo no catálogo. A busca na Apple, que limita pedidos por minuto, só entra se ele falhar.
    const buscarNaApple = faixa.origem === 'catalogo' && (tentativa > 0 || !faixa.url);
    avisar(tentativa ? 'Reconectando a prévia…' : '', faixa.origem === 'catalogo');
    pendente = true;
    let url = faixa.url;
    if (faixa.origem === 'catalogo') {
      busca = new AbortController();
      const controller = busca;
      timer = setTimeout(() => controller.abort(), 10000);
      try {
        const item = cache.get(faixa.id);
        url = item && Date.now() - item.data < 15 * 60 * 1000 ? item.url
          : buscarNaApple ? await resolver(faixa, controller.signal) : await baixar(faixa.url, controller.signal);
        if (cache.get(faixa.id)?.url !== url) { soltar(faixa.id); guardar(faixa.id, url); }
        if (id !== pedido || encerrado) return;
      } catch (erro) {
        falha(id, erro.transitorio || erro.name === 'TypeError' || erro.name === 'AbortError', erro.name === 'AbortError' ? 'A busca demorou.' : erro.name === 'TypeError' ? 'A conexão com o servidor de música caiu.' : erro.message);
        return;
      } finally { if (id === pedido) clearTimeout(timer); }
    }
    if (id !== pedido || encerrado) return;
    pendente = false;
    carregada = faixa.id;
    audio.src = url; audio.load();
    avisar();
    await tocar(id);
  }
  return {
    carregar: faixa => carregar(faixa),
    alternar(faixa) {
      if (pendente) { cancelar(); audio.pause(); avisar(); return; }
      if (carregada !== faixa.id || audio.error || !audio.src) return carregar(faixa);
      if (audio.paused) { repeticoes = 0; return tocar(); }
      cancelar(); audio.pause();
    },
    parar() { cancelar(); audio.pause(); if (audio.src) audio.currentTime = 0; avisar(); },
    // Chamado quando o áudio parou de avançar por falta de dados.
    travou() { if (audio.src && !audio.paused && !encerrado) falha(pedido, true); },
    erro() {
      if (!audio.src || !audio.error || encerrado) return;
      falha(pedido, true);
    },
    fechar() { encerrado = true; cancelar(); audio.pause(); [...cache.keys()].forEach(soltar); },
  };
}
