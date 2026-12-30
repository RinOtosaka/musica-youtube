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

// Volume do aviso: cada pessoa escolhe o seu (0 a 100)
export function volumeAviso() {
  try { return Number(localStorage.getItem("mesa.volChat") ?? 50); } catch { return 50; }
}
export function salvarVolume(v) {
  try { localStorage.setItem("mesa.volChat", v); } catch {}
}

// Barulhinho de duas notas, sem precisar de arquivo de som
let audio;
export async function tocarAviso() {
  const volume = volumeAviso() / 100;
  if (!volume) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") await audio.resume();
    [880, 1320].forEach((freq, i) => {
      const t = audio.currentTime + i * 0.12;
      const osc = audio.createOscillator(), ganho = audio.createGain();
      osc.frequency.value = freq;
      ganho.gain.setValueAtTime(volume * 0.4, t);
      ganho.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      osc.connect(ganho).connect(audio.destination);
      osc.start(t);
      osc.stop(t + 0.2);
    });
  } catch {}
}

// Separa o texto em pedaços: texto comum, link ou imagem/GIF
export function partes(texto) {
  return texto.split(/(https:\/\/\S+)/).filter(Boolean).map((p) => {
    if (!p.startsWith("https://")) return { tipo: "texto", valor: p };
    try {
      const u = new URL(p);
      const giphy = /(^|\.)giphy\.com$/.test(u.hostname) && u.pathname.match(/^\/gifs\/(?:[^/]*-)?(\w+)\/?$/);
      if (giphy) return { tipo: "imagem", valor: `https://i.giphy.com/${giphy[1]}.gif`, link: p };
      if (/\.(gif|png|jpe?g|webp|avif)$/i.test(u.pathname)) return { tipo: "imagem", valor: p, link: p };
      if (/\.(mp4|webm)$/i.test(u.pathname)) return { tipo: "video", valor: p, link: p };
    } catch {}
    return { tipo: "link", valor: p };
  });
}
