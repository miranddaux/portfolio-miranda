// Prende as últimas palavras do texto para a linha final nunca ficar com uma palavra solta.
// Junta até três palavras, só até o fim somar 16 caracteres, para não estourar telas estreitas.
export function semViuva(texto) {
  const partes = texto.split(" ");
  let fim = partes.pop();
  for (let n = 0; n < 2 && partes.length > 2 && (n === 0 || fim.length < 16); n++) {
    const junto = `${partes.at(-1)}\u00a0${fim}`;
    if (junto.length > 28) break;
    partes.pop();
    fim = junto;
  }
  // O hífen comum também quebra a linha; endereços ficam como estão.
  if (!/[@/]/.test(fim)) fim = fim.replaceAll("-", "\u2011");
  return [...partes, fim].join(" ");
}
