import { OBR } from "./common.js";

export const CANAL = "com.musicayoutube/chat";
const chave = () => `mesa.chat.${OBR.room.id}`;

export function historico() {
  try { return JSON.parse(localStorage.getItem(chave())) || []; } catch { return []; }
}

// Guarda as últimas 50 mensagens neste navegador
export function guardar(msg) {
  const lista = historico();
  if (lista.some((m) => m.id === msg.id)) return;
  try { localStorage.setItem(chave(), JSON.stringify([...lista, msg].slice(-50))); } catch {}
}

// A aba do chat está na frente? (o index.html avisa o background.html por aqui)
export function marcarAba(noChat) {
  try { localStorage.setItem("mesa.noChat", noChat ? "1" : ""); } catch {}
}
export function naAbaChat() {
  try { return localStorage.getItem("mesa.noChat") === "1"; } catch { return false; }
}
