const ACENTOS = /\p{Diacritic}/gu;

export function simplificar(texto: string) {
  return texto.normalize('NFD').replace(ACENTOS, '').toLowerCase().trim();
}

export function contemTermo(texto: string, termo: string) {
  return simplificar(texto).includes(simplificar(termo));
}
