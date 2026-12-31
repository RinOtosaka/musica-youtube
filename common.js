import OBR from "https://cdn.jsdelivr.net/npm/@owlbear-rodeo/sdk@3.1.0/+esm";
export { OBR };
export const KEY = "com.musicayoutube/estado";
export const LISTA = "com.musicayoutube/lista";

// Miro (mesmas chaves de antes: o quadro já salvo na sala continua valendo)
export const MIRO_KEY = "com.exemplo.miro/board";
export const LIVRO = "com.musicayoutube/livro";
export const POPOVER = "com.exemplo.miro/popover";

// Aceita o link normal do quadro e devolve o link de incorporação (ou null)
export function toEmbed(link) {
  try {
    const url = new URL(link.trim());
    const id = url.pathname.match(/^\/app\/(?:board|live-embed)\/([^/]+)/)?.[1];
    if (url.protocol !== "https:" || url.hostname !== "miro.com" || !id) return null;
    return `https://miro.com/app/live-embed/${id}/${url.search}`;
  } catch {
    return null;
  }
}

// Estante do livro: nomes, páginas e partes salvas (os PDFs ficam no IndexedDB)
export const ESTANTE = "mesa.livros";
export function livros() {
  try { return JSON.parse(localStorage.getItem(ESTANTE)) || []; } catch { return []; }
}

export const PRINTS = "mesa.prints";
export function prints() {
  try { return JSON.parse(localStorage.getItem(PRINTS)) || []; } catch { return []; }
}
